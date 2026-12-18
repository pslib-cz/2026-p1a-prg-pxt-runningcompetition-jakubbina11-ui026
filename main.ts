radio.setFrequencyBand(3) // 0-83
radio.setTransmitPower(4) // 0-7 dBm

radio.setGroup(105); //0-255

//input.onButtonPressed(Button.A, function() {
//    radio.sendValue("norma", randint(1, 9))
//})

//radio.onReceivedValue(function(name: string, value: number) {
//  if (name === "norma") {
//      radio.sendValue("lolipop", value)
//      basic.showNumber(value)
//  } 
//})

let lightLevel: number;
let holdLevel: number = 30;
let referenceLight: number = 0;
let actualLight: number = 0;
let showLight: number;
let checkRevert: number = 0;
let durationRunning: number = 0;
let mode: number = 0;
let lastRes: number = 0;
// 0 start 1 running 2 finish

for (let i = 1; i < 6; i += 1) {
    referenceLight += input.lightLevel()
}
referenceLight /= 5;
//stredni uroven svetla

//if (mode == 0 && (referenceLight - actualLight) > 30) {
// onGoing();
//console.log(1)
//basic.showLeds(`
//       # . . . #
//        . . . . .
//         . . . . .
//          . . . . .
//           # . . . #`);
//}

if (mode == 1 && (referenceLight - actualLight) > 30) {
    radio.sendValue("endRun", durationRunning)
    endRun();
}
//pro kazdy jini kod

function start(): void {
    radio.sendValue("waiting", 1)
    durationRunning = 0;
    mode = 0;
}

function onGoing(): void {
    mode = 1;
    radio.sendValue("running", 1)
    durationRunning = control.millis()
    basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #`);
}//mereni casu


function endRun(): void {
    basic.showNumber(durationRunning)
    lastRes = durationRunning;
    durationRunning = 0;
    mode = 2;
}

function result(): void {
    basic.showNumber(lastRes)
}

input.onButtonPressed(Button.AB, function () {
    start()
})

input.onButtonPressed(Button.A, function () {
    result()
})
basic.forever(function () {
    //   let reverttoStart: boolean = input.buttonIsPressed(Button.AB)
    //  if (reverttoStart == true) {
    //
    //       checkRevert += 1;
    //      if (checkRevert > 10) {
    //         start()
    //        checkRevert = 0
    //   }
    //  }
    // else { checkRevert = 0 }
    // onGoing nebo endRun do start




    //    let wantRes: boolean = input.buttonIsPressed(Button.A)
    //    if (mode == 2 && wantRes == true) {
    //        radio.sendValue("result", 1)
    //        result()
    //    }
})


radio.onReceivedValue(function (name: string, value: number) {
    if (name === "waiting") {
        durationRunning = 0
    }

    if (name === "running") {
        durationRunning = control.millis()
        //mereni casu do konce
    }
    if (name === "endRun", durationRunning) {
        endRun()
        //konec run
    }
    if (name === "result") {
        result()
    }
})