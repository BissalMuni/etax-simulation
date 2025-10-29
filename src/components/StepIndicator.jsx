import React from 'react';

const StepIndicator = ({ currentStep }) => {
  const steps = [
    { num: 1, label: '납세\n의무자\n입력', imgClass: 'long' },
    { num: 2, label: '물건\n내역\n확인', imgClass: 'long' },
    { num: 3, label: '세액\n계산및\n신고', imgClass: 'long' },
    { num: 4, label: '납부', imgClass: 'short' },
    { num: 5, label: '납부\n확인', imgClass: '' }
  ];

  return (
    <ul className="step five">
      {steps.map((step, index) => (
        <li
          key={step.num}
          className={`${currentStep === step.num ? 'current' : ''} ${index === steps.length - 1 ? 'last' : ''}`}
        >
          <div className={step.imgClass}>
            <span>
              <img
                src={`/step0${step.num}.gif`}
                alt={`step ${step.num}${currentStep === step.num ? ' (현재)' : ''}`}
                style={{ border: 0 }}
              />
            </span>
            {step.label.split('\n').map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < step.label.split('\n').length - 1 && <br />}
              </React.Fragment>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default StepIndicator;
