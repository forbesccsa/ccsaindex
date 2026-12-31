const countdown = document.querySelector("[data-deadline]");

if (countdown) {
  const deadline = new Date(countdown.dataset.deadline).getTime();
  const units = {
    days: 24 * 60 * 60 * 1000,
    hours: 60 * 60 * 1000,
    minutes: 60 * 1000,
    seconds: 1000
  };
  let interval;

  const updateCountdown = () => {
    let remaining = Math.max(0, deadline - Date.now());

    Object.entries(units).forEach(([unit, milliseconds]) => {
      const value = Math.floor(remaining / milliseconds);
      remaining %= milliseconds;
      countdown.querySelector(`[data-countdown-${unit}]`).textContent = String(value).padStart(2, "0");
    });

    if (deadline <= Date.now()) {
      clearInterval(interval);
      countdown.setAttribute("aria-label", "CTF Yuddha has started");
    }
  };

  updateCountdown();
  interval = window.setInterval(updateCountdown, 1000);
}
