import React from "react";

const activities = [
    "Hiking in the Alps",
    "Surfing in Bali",
    "Sightseeing in NYC"
];

const Activities = () => {
    return ( <
        div className = "p-6" >
        <
        h2 className = "text-2xl font-bold text-blue-600" > Things to Do < /h2> <
        ul className = "mt-4" > {
            activities.map((activity, index) => ( <
                li key = { index }
                className = "py-2" > { activity } < /li>
            ))
        } <
        /ul> <
        /div>
    );
};

export default Activities;