import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const StatCounter = ({
  value,
  label,
  suffix = "",
  prefix = "",
  duration = 2.5,
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const CountUpComponent = CountUp.default || CountUp;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-heading">
        {inView ? (
          <CountUpComponent
            start={0}
            end={value}
            duration={duration}
            separator=","
            prefix={prefix}
            suffix={suffix}
          />
        ) : (
          <span>0{suffix}</span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-gray-600 uppercase tracking-wide">
        {label}
      </h3>
    </div>
  );
};

export default StatCounter;
