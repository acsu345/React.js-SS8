"use strict";
var weekDays;
(function (weekDays) {
    weekDays["monday"] = "Monday";
    weekDays["tuesday"] = "Tuesday";
    weekDays["wednesday"] = "Wednesday";
    weekDays["thursday"] = "Thursday";
    weekDays["friday"] = "Friday";
    weekDays["saturday"] = "Saturday";
    weekDays["sunday"] = "Sunday";
})(weekDays || (weekDays = {}));
for (let day in weekDays) {
    console.log(weekDays[day]);
}
