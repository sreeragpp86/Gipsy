import re


class WakeWordDetector:
    WAKE_PATTERN = re.compile(
        r"(?:^|\b)(?:"
        r"(?:hey|hi|hello|ok|okay|yo|a)\s*[,.]?\s*(?:gipsy|gypsy|jipsy|gipsi|gibsy|jepsy|jipsi|tipsy|dipsy|chipsy|yipsy)"
        r"|(?:gipsy|gypsy|jipsy|gipsi|gibsy|jepsy)"
        r")[,\s.!?'’]*(.*)$",
        re.IGNORECASE,
    )

    def extract_wake_command(self, text: str) -> tuple[bool, str]:
        if not text:
            return False, ""
        match = self.WAKE_PATTERN.search(text.strip())
        if match:
            cmd = match.group(1).strip()
            cmd = re.sub(r"^[,\s.!?]+|[,\s.!?]+$", "", cmd).strip()
            return True, cmd
        return False, ""
