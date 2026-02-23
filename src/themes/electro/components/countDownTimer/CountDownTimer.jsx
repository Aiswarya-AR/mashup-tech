import useCountdown from '../../../../components/common/countDownTimer';
import './CountdownTimer.css';

function CountdownTimer({
  targetDate,
  labels = { hours: 'Hours', minutes: 'Mins', seconds: 'Secs' },
  expiredText = 'Sale Ended',
}) {
  const { hours, minutes, seconds, expired } = useCountdown(targetDate);

  if (expired) {
    return (
      <div className="cdt-expired">
        <span>⏰</span> {expiredText}
      </div>
    );
  }

  return (
    <div className="cdt">

      {/* Hours */}
      <div className="cdt__box">
        <span className="cdt__value" key={hours}>{hours}</span>
        <small className="cdt__label">{labels.hours}</small>
      </div>

      <span className="cdt__sep">:</span>

      {/* Minutes */}
      <div className="cdt__box">
        <span className="cdt__value" key={minutes}>{minutes}</span>
        <small className="cdt__label">{labels.minutes}</small>
      </div>

      <span className="cdt__sep">:</span>

      {/* Seconds — key changes every second to trigger the flip animation */}
      <div className="cdt__box">
        <span className="cdt__value cdt__value--tick" key={seconds}>{seconds}</span>
        <small className="cdt__label">{labels.seconds}</small>
      </div>

    </div>
  );
}

export default CountdownTimer;
