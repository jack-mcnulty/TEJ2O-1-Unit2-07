/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Jack
 * Created on: Sep 2025
 * This program makes the microbit a cookie clicker
*/

let numberOfcookies: number = 0

//setup
basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onButtonPressed(Button.A, function () {
    numberOfcookies = numberOfcookies + 1
    basic.clearScreen()
    basic.showNumber(numberOfcookies)
}
)