
import iconObjects from "../../assets/icons/icons.json";
import type { SVGProps } from "react";

interface IconObjects {
    name: string;
    viewBox?: string;
    xmlns?: string;
    path: string[];
}

const icons = iconObjects as IconObjects[];



export const renderIcon = (iconName: string, props: SVGProps<SVGSVGElement> = {}) => {
    const icon = icons.find((data) => data.name === iconName);

    if (!icon) {
        // console.warn(`Icon with name "${iconName}" not found.`);
        return;
    }

    const { viewBox, xmlns, path } = icon;

    return (
        <svg
            width={props.width || "24"}
            height={props.height || "24"}
            viewBox={viewBox || "0 0 24 24"
            }
            fill={props.fill || "none"}
            xmlns={xmlns || "http://www.w3.org/2000/svg"}
            {...props}
        >
            {
                path.map((d, index) => (
                    <path
                        key={index}
                        d={d}
                        stroke={props.stroke || "currentColor"}
                        strokeWidth={props.strokeWidth || "2"}
                        strokeLinecap={props.strokeLinecap || "round"}
                        strokeLinejoin={props.strokeLinejoin || "round"}
                    />
                ))
            }
        </svg>
    );
};

