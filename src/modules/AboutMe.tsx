// File: components/AboutMe.js
import React from 'react';
import { Flex, RevealFx, Text } from "@/once-ui/components";
import {Heading} from "../once-ui/components";

const AboutMe = () => {
    return (
        <Flex direction="column" alignItems="center" justifyContent="center" style={{ marginTop: "30px" }}>
            <Heading variant="display-strong-s" style={{ fontWeight: "bold", marginBottom: "16px", textShadow: "0 0 5px rgba(255, 255, 255, 0.8)" }}>About Me</Heading>
            <Text variant="body-default-m"  style={{ textAlign: "center", maxWidth: "1000px", fontSize: "19px" , color: "#D8D8D8" }}>
                Hi, I'm Niclas, a passionate software developer with a love for creating dynamic and engaging web applications.
                I have experience working with a variety of programming languages and frameworks, including Java,  JavaScript, Python, and React.
                I enjoy problem-solving and continuously learning new technologies to improve my skills.
                When I'm not coding, you can find me exploring the latest tech trends, contributing to open source projects, or enjoying a good book.
            </Text>
        </Flex>
    );
};

export default AboutMe;
