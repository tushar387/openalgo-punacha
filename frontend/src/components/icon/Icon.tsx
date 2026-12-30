import { renderIcon } from "./RenderIcon";
import type { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
    iconName: string;
    size?: string | number;
}

const Icon = ({
    iconName,
    className = "",
    strokeWidth,
    fill = "none",
    size,
    width,
    height,
    ...restProps
}: IconProps) => {
    const finalWidth = width || size || "16";
    const finalHeight = height || size || "16";

    const iconProps: SVGProps<SVGSVGElement> = {
        className,
        strokeWidth,
        fill,
        width: finalWidth,
        height: finalHeight,
        ...restProps,
    };

    return <>{renderIcon(iconName, iconProps)}</>;
};



export default Icon;
