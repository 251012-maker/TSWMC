function Move_Forward() {
    CUHK_JC_iCar.carCtrlSpeed(CUHK_JC_iCar.CarState.Forward, 40)
}

function Turn_Right() {
    CUHK_JC_iCar.carCtrlSpeed(CUHK_JC_iCar.CarState.TurnRight, 40)
}

function Turn_Left() {
    CUHK_JC_iCar.carCtrlSpeed(CUHK_JC_iCar.CarState.TurnLeft, 40)
}

//  33
function Line_Tracking_Mode() {
    
    huskylens.request()
    if (huskylens.isAppear(1, HUSKYLENSResultType_t.HUSKYLENSResultArrow)) {
        xcenter = huskylens.readeArrow(1, Content2.xTarget)
        if (xcenter < 100) {
            Turn_Left()
        }
        
        if (xcenter >= 100 && xcenter <= 220) {
            Move_Forward()
        }
        
        if (xcenter > 220) {
            Turn_Right()
        }
        
    } else {
        CUHK_JC_iCar.carStop()
    }
    
}

let xcenter = 0
huskylens.initI2c()
huskylens.initMode(protocolAlgorithm.ALGORITHM_LINE_TRACKING)
basic.showIcon(IconNames.Yes)
basic.forever(function on_forever() {
    Line_Tracking_Mode()
})
