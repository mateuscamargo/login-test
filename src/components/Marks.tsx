
import * as React from "react";
import { IMaskInput } from "react-imask";

type MaskCommonProps = {
  name: string;
  onChange: (event: { target: { name: string; value: string } }) => void;
};

export const CpfMask = React.forwardRef<HTMLInputElement, MaskCommonProps>(
  function CpfMask(props, ref) {
    const { onChange, name, ...other } = props;

    return (
      <IMaskInput
        {...other}
        mask="000.000.000-00"
        inputRef={ref as any}
        onAccept={(value: unknown) =>
          onChange({ target: { name, value: String(value) } })
        }
        overwrite
      />
    );
  }
);

export const PhoneMask = React.forwardRef<HTMLInputElement, MaskCommonProps>(
  function PhoneMask(props, ref) {
    const { onChange, name, ...other } = props;

    return (
      <IMaskInput
        {...other}
        mask={[
          { mask: "(00) 0000-0000" },
          { mask: "(00) 00000-0000" },
        ]}
        inputRef={ref as any}
        onAccept={(value: unknown) =>
          onChange({ target: { name, value: String(value) } })
        }
        overwrite
      />
    );
  }
);