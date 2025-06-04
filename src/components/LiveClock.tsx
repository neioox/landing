import Clock from "react-live-clock";
import { Flex } from "@/once-ui/components";

function LiveClockComponent(): JSX.Element {
    return (
        <Flex
            style={{
                justifyContent: "center",
                alignItems: "center",

                display: "flex",
            }}
        >
            <h1
                style={{
                    textAlign: "center",
                    textShadow: "0 0 5px rgba(255, 255, 255, 0.8)",
                    fontSize: "90px",
                }}
            >
                <Clock format="HH:mm:ss" interval={1000} ticking={true} />
            </h1>
        </Flex>
    );
}

export default LiveClockComponent;
