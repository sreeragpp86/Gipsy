import os
from unittest.mock import AsyncMock, MagicMock, patch
import pytest
from app.llm import _execute_pipeline, load_system_prompt, match_fallback_intent
from tools.os_tools import SCREENSHOT_PATH, capture_screen
from tools.registry import OLLAMA_TOOLS, TOOL_MAPPING, execute_tool


def test_system_prompt_loading():
    prompt = load_system_prompt()
    assert "Gipsy" in prompt
    assert "concise" in prompt.lower()
    assert "capture_screen" in prompt


def test_ollama_tool_schemas():
    tool_names = [t["function"]["name"] for t in OLLAMA_TOOLS]
    assert "open_application" in tool_names
    assert "get_system_telemetry" in tool_names
    assert "set_volume" in tool_names
    assert "run_quick_action" in tool_names
    assert "capture_screen" in tool_names
    assert "capture_screen" in TOOL_MAPPING


def test_tool_telemetry():
    result = execute_tool("get_system_telemetry", {})
    assert result["success"] is True
    assert "telemetry" in result
    assert "cpu_usage" in result["telemetry"]
    assert "memory_used" in result["telemetry"]


def test_tool_volume():
    result = execute_tool("set_volume", {"level": 50})
    assert result["success"] is True
    assert result["level"] == 50


def test_tool_quick_action():
    result = execute_tool("run_quick_action", {"action": "unmute"})
    assert result["success"] is True


def test_unknown_tool():
    result = execute_tool("nonexistent_tool", {})
    assert result["success"] is False
    assert "not registered" in result["error"]


def test_fallback_intent_word_boundaries_and_precedence():
    assert match_fallback_intent("unmute my audio") == ("run_quick_action", {"action": "unmute"})
    assert match_fallback_intent("mute the speakers") == ("run_quick_action", {"action": "mute"})
    assert match_fallback_intent("wait a minute") is None
    assert match_fallback_intent("what time is on the clock") is None
    assert match_fallback_intent("lock my screen") == ("run_quick_action", {"action": "lock_screen"})


@pytest.mark.anyio
async def test_fallback_lock_screen_enforces_admin_gate():
    class RecordingManager:
        def __init__(self):
            self.events = []

        async def broadcast(self, msg):
            self.events.append(msg)

    mock_tts = MagicMock()
    mock_tts.enqueue_sentence = AsyncMock()
    mock_tts.finish_stream = AsyncMock()

    mgr = RecordingManager()
    with patch("app.llm.get_available_ollama_model", return_value=None), patch(
        "app.llm.execute_tool"
    ) as mock_exec, patch(
        "app.llm._authorize_and_execute_tool",
        new=AsyncMock(return_value={"success": False, "error": "Manual admin authorization rejected."}),
    ) as mock_gate, patch("app.llm.tts_engine", mock_tts):
        await _execute_pipeline("lock my screen", mgr)
        mock_gate.assert_awaited_once_with("run_quick_action", {"action": "lock_screen"}, mgr)
        assert mock_exec.called is False


@pytest.mark.anyio
async def test_multi_tool_message_history_ordering():
    class RecordingManager:
        async def broadcast(self, msg):
            pass

    assistant_msg = {
        "role": "assistant",
        "content": "",
        "tool_calls": [
            {"function": {"name": "open_application", "arguments": {"app_name": "Notes"}}},
            {"function": {"name": "get_system_telemetry", "arguments": {}}},
        ],
    }
    mock_resp = MagicMock()
    mock_resp.status_code = 200
    mock_resp.json.return_value = {"message": assistant_msg}

    captured_messages = []

    async def fake_stream(client, model_name, messages, manager):
        captured_messages.extend(messages)

    mock_client = AsyncMock()
    mock_client.__aenter__.return_value = mock_client
    mock_client.post.return_value = mock_resp

    with patch("app.llm.get_available_ollama_model", return_value="qwen3.5:4b"), patch(
        "app.llm.httpx.AsyncClient", return_value=mock_client
    ), patch("app.llm._authorize_and_execute_tool", new=AsyncMock(return_value={"success": True})), patch(
        "app.llm._stream_tool_followup", side_effect=fake_stream
    ):
        await _execute_pipeline("open Notes and check my CPU", RecordingManager())

    roles = [m["role"] for m in captured_messages]
    assert roles == ["system", "user", "assistant", "tool", "tool"]


def test_capture_screen_missing_permission():
    with patch("tools.os_tools.platform.system", return_value="Darwin"), patch(
        "tools.os_tools.subprocess.run"
    ) as mock_run:
        mock_run.return_value = MagicMock(returncode=1, stderr="could not create image from display")
        res = capture_screen("What error is shown?")
        assert res["success"] is False
        assert "Screen Recording" in res["error"]
        assert not os.path.exists(SCREENSHOT_PATH)


def test_capture_screen_success_and_cleanup():
    def fake_screencapture(*args, **kwargs):
        with open(SCREENSHOT_PATH, "wb") as f:
            f.write(b"\x89PNG\r\n\x1a\nfake_png_bytes")
        return MagicMock(returncode=0)

    mock_resp = MagicMock()
    mock_resp.status_code = 200
    mock_resp.json.return_value = {"message": {"content": "A terminal displaying a pytest error."}}

    with patch("tools.os_tools.platform.system", return_value="Darwin"), patch(
        "tools.os_tools.subprocess.run", side_effect=fake_screencapture
    ), patch("tools.os_tools.httpx.post", return_value=mock_resp) as mock_post:
        res = capture_screen("What is on my screen?")
        assert res["success"] is True
        assert "terminal" in res["analysis"].lower()
        assert mock_post.called
        assert not os.path.exists(SCREENSHOT_PATH)
