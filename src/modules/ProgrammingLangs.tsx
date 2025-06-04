import React from "react";
import { Grid, Flex, Text, Heading } from "@/once-ui/components";
import { FaJsSquare, FaPython, FaJava, FaCuttlefish, FaDocker, FaNodeJs, FaReact, FaLinux, FaGithub } from "react-icons/fa";

interface ProgrammingLanguage {
    name: string;
    icon: JSX.Element;
}

const programmingLanguages: ProgrammingLanguage[] = [
    { name: "JavaScript", icon: <FaJsSquare /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Java", icon: <FaJava /> },
    { name: "C++", icon: <FaCuttlefish /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "TypeScript", icon: <FaNodeJs /> },
    { name: "React", icon: <FaReact /> },
    { name: "Linux", icon: <FaLinux /> },
    { name: "GitHub", icon: <FaGithub /> },
];

const ProgrammingLangs: React.FC = () => {
    return (
        <Flex
            direction="column"
            alignItems="center"
            justifyContent="center"
            style={{
                gap: "24px", // Ensure consistent spacing
                padding: "16px", // Ensure consistent padding
                textAlign: "center", // Ensure text alignment
                width: "100%", // Prevent shrinking
            }}
        >
            {/* Heading Section */}
            <Heading
                variant="display-strong-m"
                style={{
                    textAlign: 'center', // Explicit center alignment
                    fontWeight: 'bold',
                    marginBottom: '20px',
                    textShadow: '0 0 5px rgba(255, 255, 255, 0.8)',
                }}
            >
                Technologies I am working with
            </Heading>

            {/* Grid Section */}
            <Grid
                radius="l"
                border="neutral-medium"
                borderStyle="solid-1"
                columns="repeat(3, 1fr)"
                tabletColumns="1col"
                mobileColumns="1col"
                fillWidth
                style={{
                    gap: "16px", // Ensure consistent gap in grid
                    margin: "0 auto", // Center the grid horizontally
                }}
            >
                {programmingLanguages.map((language) => (
                    <Flex
                        key={language.name}
                        fillWidth
                        paddingY="8"
                        gap="8"
                        direction="column"
                        style={{
                            padding: 'var(--responsive-space-l)',
                            border: '1px solid var(--neutral-medium)',
                            alignItems: "center", // Center icons and text
                        }}
                    >
                        <Flex fillWidth gap="12" alignItems="center">
                            {/* Render the icon */}
                            <div style={{ fontSize: "2rem" }}>
                                {language.icon}
                            </div>
                            {/* Render the name */}
                            <Text variant="body-strong-m" onBackground="neutral-strong">
                                {language.name}
                            </Text>
                        </Flex>
                    </Flex>
                ))}
            </Grid>
        </Flex>
    );
};

export default ProgrammingLangs;
