import Button from "@suid/material/Button";
import { createSignal, createEffect, on, splitProps, mergeProps } from "solid-js";

export default function Counter(props: any) {
    const [value, setValue] = createSignal(0);
    const [, otherProps] = splitProps(props, ["label"]);

    const baseProps = mergeProps({ label: 'Increment' }, props);

    const propsAndValue = mergeProps(props, { get value() { return value() } });
    const onClick = () => setValue(value() + 1);

    createEffect(on(
        () => [value()],
        () => {
            console.log("Value: " + propsAndValue.value);
        }
    ));

    return <div {...otherProps}>
        Value: {value()}
        <Button onClick={onClick}>{baseProps.label}</Button>
    </div>
}

