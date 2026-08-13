function turnRight () {
    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, fast)
    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, stop)
    basic.pause(900)
    maqueen.motorStop(maqueen.Motors.All)
}
function foundObject () {
    while (maqueen.Ultrasonic() < 20) {
        maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, slow)
        maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, fast)
    }
    basic.pause(470)
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, slow)
    basic.pause(100)
    turnRight()
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, fast)
    basic.pause(800)
    turnRight()
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, fast)
    while (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1) {
        maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 30)
    }
    basic.pause(200)
    maqueen.motorStop(maqueen.Motors.All)
    maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, fast)
    maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, fast)
    basic.pause(450)
}
let stop = 0
let fast = 0
let slow = 0
basic.showIcon(IconNames.Heart)
slow = 10
fast = 35
stop = 0
basic.forever(function () {
    if (maqueen.Ultrasonic() < 8) {
        foundObject()
    } else {
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
            maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, fast)
        }
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 0 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 1) {
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CCW, slow)
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, fast)
        }
        if (maqueen.readPatrol(maqueen.Patrol.PatrolLeft) == 1 && maqueen.readPatrol(maqueen.Patrol.PatrolRight) == 0) {
            maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, fast)
            maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CCW, slow)
        }
    }
})
