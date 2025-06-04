import React from 'react';
import { Flex } from "@/once-ui/components";
import {color} from "@csstools/css-color-parser";

interface Props {
    name: string;
    description: string;
    image: string;
    side: "left" | "right";
}

const Project: React.FC<Props> = ({ name, description, image, side }) => {
    return (
        <Flex direction="column" border="neutral-medium" borderStyle="solid-1" padding="m" gap="m" radius="l"
              marginTop={"l"} shadow="m">
            <h1 style={{textShadow: "0 0 5px #ffffff, 0 0 20px #ffffff, 0 0 30px #ffffff"}}>{name}</h1>

            <Flex direction="row" gap="m" align="center">
                {side === "left" && (
                    <img src={image} alt={`${name} project image`}
                         style={{width: "500px", height: "500px", objectFit: "cover", borderRadius: "L"}}/>
                )}
                <p style={{color:"#D8D8D8"}}>{description}</p>
                {side === "right" && (
                    <img src={image} alt={`${name} project image`}
                         style={{width: "500px", height: "500px", objectFit: "cover"}}/>
                )}
            </Flex>
        </Flex>
    );
};

export default Project;
