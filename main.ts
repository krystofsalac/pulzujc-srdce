input.onGesture(Gesture.Shake, function () {
    turtle.pen(TurtlePenMode.Up)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    turtle.turnLeft()
})
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    turtle.pen(TurtlePenMode.Down)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    turtle.forward(1)
})
input.onButtonPressed(Button.B, function () {
    turtle.turnRight()
})
