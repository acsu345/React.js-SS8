enum weekDays{
    monday = "Monday",
    tuesday = "Tuesday",
    wednesday = "Wednesday",
    thursday = "Thursday",
    friday = "Friday",
    saturday = "Saturday",
    sunday = "Sunday"
}
for (let day in weekDays) {
    console.log(weekDays[day as keyof typeof weekDays]);
}