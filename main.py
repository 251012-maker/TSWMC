def Move_Forward():
    CUHK_JC_iCar.car_ctrl_speed(CUHK_JC_iCar.CarState.FORWARD, 40)
def Turn_Right():
    CUHK_JC_iCar.car_ctrl_speed(CUHK_JC_iCar.CarState.TURN_RIGHT, 40)
def Turn_Left():
    CUHK_JC_iCar.car_ctrl_speed(CUHK_JC_iCar.CarState.TURN_LEFT, 40)
# 33
def Line_Tracking_Mode():
    global xcenter
    huskylens.request()
    if huskylens.is_appear(1, HUSKYLENSResultType_t.HUSKYLENS_RESULT_ARROW):
        xcenter = huskylens.reade_arrow(1, Content2.X_TARGET)
        if xcenter < 100:
            Turn_Left()
        if xcenter >= 100 and xcenter <= 220:
            Move_Forward()
        if xcenter > 220:
            Turn_Right()
    else:
        CUHK_JC_iCar.car_stop()
xcenter = 0
huskylens.init_i2c()
huskylens.init_mode(protocolAlgorithm.ALGORITHM_LINE_TRACKING)
basic.show_icon(IconNames.YES)

def on_forever():
    Line_Tracking_Mode()
basic.forever(on_forever)
