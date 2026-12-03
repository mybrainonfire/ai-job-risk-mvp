# score.py - AI Job Risk scoring logic
W_OBS, W_THEORY = 0.6, 0.4
TIERS = [(0, 25, "Low"), (25, 50, "Moderate"), (50, 75, "High"), (75, 101, "Very High")]

def task_score(obs, theory):
    if obs is not None and theory is not None:
        return W_OBS * obs + W_THEORY * theory, 1.0
    elif obs is not None:
        return obs, 0.7
    else:
        return theory or 0, 0.5

def job_score(tasks):
    num = den = 0.0
    for t in tasks:
        s, _ = task_score(t.get("obs"), t.get("theory"))
        w = (t.get("importance", 3) / 5) * (t.get("relevance", 80) / 100)
        num += w * s
        den += w
    score = round(100 * num / den) if den else 0
    tier = next((n for lo, hi, n in TIERS if lo <= score < hi), "High")
    return {"score": score, "tier": tier}
