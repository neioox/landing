import React from 'react';
import Project from "../components/Project";
import { Flex } from "../once-ui/components";

interface ProjectProps {
    name: string;
    description: string;
    image: string;
    side: "left" | "right";
}

function Projects() {
    const projectsData: ProjectProps[] = [
        {
            name: "Project One",
            description: "This is the description for project one.",
            image: "https://via.placeholder.com/100",
            side: "left",
        },
        {
            name: "Project Two",
            description: "This is the description for project two.",
            image: "https://via.placeholder.com/100",
            side: "right",
        },
        {
            name: "Project Three",
            description: "This is the description for project three.",
            image: "https://via.placeholder.com/100",
            side: "left",
        },
    ];

    return (


<>

            <Project name={"test"} description={"Lorem ipsum odor amet, consectetuer adipiscing elit. Efficitur gravida senectus, tempor nascetur bibendum turpis. Porta parturient ligula felis primis aliquet massa rutrum suspendisse. Per penatibus facilisis platea magna egestas felis urna sociosqu. Proin ultrices lectus conubia vitae ridiculus proin aliquet molestie. Sollicitudin egestas pellentesque cubilia natoque malesuada. Fringilla mi consequat quisque luctus, vivamus pharetra elementum mollis. Hendrerit id a sollicitudin volutpat mattis curabitur porta. Phasellus porttitor turpis magna pharetra imperdiet sed bibendum donec. Aliquet tristique nec laoreet, sit est varius. Scelerisque penatibus platea morbi posuere vestibulum aptent. Mus torquent porta natoque imperdiet aliquet auctor augue mus. Class justo quis ac, nam ultricies risus ultrices? In nullam senectus viverra faucibus parturient diam vitae aptent. Interdum lorem orci aptent finibus condimentum elementum; ac nisl. Pellentesque magna montes cras blandit per. Porta at porttitor fames blandit potenti magna ullamcorper. Potenti vivamus fusce class eros lobortis pretium elementum. Pharetra dolor fusce amet facilisis; eleifend lacus quam. Montes dolor facilisi tortor; purus sed viverra sagittis quis urna. Faucibus consectetur cubilia primis nascetur aliquet nullam morbi nam facilisi. Curae taciti etiam mattis facilisis mus euismod sed. Porta iaculis sit congue orci orci pulvinar. Est nostra arcu leo sed vestibulum egestas imperdiet diam. Enim ipsum nam cras montes elit vivamus. Netus faucibus ligula mauris elementum aliquam ultricies, taciti tortor. Gravida sem dictumst duis taciti suscipit dis. Nibh pharetra suscipit lobortis aptent eros magna libero parturient. Fusce sed mattis quisque tempus curae egestas habitasse. Dapibus ex leo gravida praesent velit orci. At maximus velit ultrices justo magnis ac. Aliquam facilisis ornare enim tortor congue iaculis. Integer libero vel fusce vestibulum metus tellus placerat? Risus et hendrerit scelerisque gravida cursus tellus condimentum lacus morbi. Aenean ut quam, non praesent efficitur enim auctor! Mattis accumsan eu mollis venenatis eu auctor. Inceptos sodales laoreet ornare ullamcorper sagittis. Etiam himenaeos platea sociosqu donec facilisis pellentesque sagittis interdum. Facilisis sollicitudin nisi eros suscipit nostra. Bibendum purus nam facilisi iaculis penatibus ullamcorper rhoncus ad dignissim. Tempus dictum elementum eleifend neque mi blandit eu tellus. Viverra odio nisl suscipit erat suspendisse consequat egestas natoque fringilla. Massa conubia felis ut gravida massa vivamus sem. Lectus quis lobortis lacus; primis rhoncus leo. Elementum nec proin varius iaculis duis. Aliquet venenatis etiam consequat enim cursus sem congue libero. Gravida nisi aliquam cras vehicula mattis efficitur, ac per. Fermentum tincidunt orci nullam, phasellus risus inceptos sem. Pretium curae facilisi magna nulla ullamcorper. Laoreet nulla pharetra eleifend facilisi eu congue facilisis. Nunc tempor tortor iaculis scelerisque faucibus ornare risus. Tellus at ac litora eros massa lorem cubilia. Tristique iaculis aliquet tortor eros magnis et ridiculus fringilla. Ridiculus maecenas per lacinia maecenas fames natoque praesent id? Nullam litora facilisi penatibus tellus vestibulum imperdiet. Nunc tempor scelerisque, ut habitasse nullam at. Eleifend fermentum praesent erat; habitant dictum vivamus accumsan auctor. Commodo aliquet est phasellus nec malesuada, aliquam felis viverra iaculis. Justo est sodales magna dolor torquent nostra duis vitae."} image={"https://via.placeholder.com/1600"} side="right">


            </Project>

        <Project name={"test"} description={"Lorem ipsum odor amet, consectetuer adipiscing elit. Lobortis nulla egestas nunc rutrum potenti. Ultricies arcu dictum ullamcorper posuere eget. Neque mus metus congue parturient rhoncus quis venenatis id ullamcorper. Nisl dolor potenti vestibulum dictum habitasse libero consequat vestibulum. Ex ac metus augue consectetur sagittis finibus ornare habitasse quam. Commodo eget mus dictum montes volutpat. Porta varius sem torquent finibus nibh aliquam aptent."} image={"https://via.placeholder.com/1600"} side="left">


        </Project>
</>

    );
}

export default Projects;
