export const getDirection = (deg) => {
    // const dir = deg / 360
    // if (deg >= 0 && deg < 45  || deg > 315 && deg <= 359) {
    //     return "Север";
    // } else {
        
    // }

    const direction = [
        "Север",
        "Северо-восток",
        "Восток",
        "Юго-восток",
        "Юг",
        "Юго-запад",
        "Запад",
        "Северо-запад",
    ];

    return direction[Math.round(deg / 45 % 8)];
};