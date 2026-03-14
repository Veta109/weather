export const getDate = (dt, type) => {
    const date = new Date(dt * 1000);
    return type == "day" ? date.toLocaleString('RU', {
        day:"numeric",
    }) : 
    type == "week" ? date.toLocaleString('RU', {
        weekday:"short",
    }) : 
    type == "month" ? date.toLocaleString('RU', {
        month:"short",
    }) : "";
}