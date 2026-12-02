from enum import Enum
def main():
    totalDistanceTraveled = 0
    with open('inputs/day2.txt', 'r') as f:
        lines = f.readlines()
        while lines:
            line = lines.pop(0).strip()

            colorInstances = calculateColorInstances(line)
            rearrangedRobotProgram = createRobotProgramFromColorInstances(sortColorInstancesOnPosition(colorInstances))
            totalDistanceTraveled = calculateTotalDistanceTraveled(line)
            totalDistanceTraveledRearranged = calculateTotalDistanceTraveled(rearrangedRobotProgram)

            print(f"Color instances: {colorInstances}")
            print(f"Rearranged robot program: {rearrangedRobotProgram}")
            print(f"Total distance traveled: {totalDistanceTraveled}")
            print(f"Total distance traveled (rearranged): {totalDistanceTraveledRearranged}")

def calculateTotalDistanceTraveled(robotProgram):
    ColorsPosition = {
        'r': 1,
        'o': 2,
        'y': 3,
        'g': 4,
        'b': 5,
        'v': 6,
    }
    # The puzzle assumes that the starting waypoint is red.
    currentWaypointPosition = 1
    totalDistanceTraveled = 0
    for colorwaypoint in robotProgram:
        nextWaypointPosition = ColorsPosition[colorwaypoint]
        totalDistanceTraveled += calculateWaypointDistance(currentWaypointPosition, nextWaypointPosition)
        currentWaypointPosition = nextWaypointPosition

    return totalDistanceTraveled

def calculateWaypointDistance(currentWaypointPosition, nextWaypointPosition):
        if (nextWaypointPosition == currentWaypointPosition):
            return 6
        elif(nextWaypointPosition < currentWaypointPosition):
            return abs(currentWaypointPosition - 6) + nextWaypointPosition
        else:
            return abs(nextWaypointPosition - currentWaypointPosition)

def calculateColorInstances(robotProgram):
    colorInstances = {}
    for colorwaypoint in robotProgram:
        colorInstances[colorwaypoint] = colorInstances.get(colorwaypoint, 0) + 1

    return colorInstances

def sortColorInstancesOnPosition(colorInstances):
    ColorsPosition = {
        'r': 6,
        'o': 2,
        'y': 3,
        'g': 4,
        'b': 5,
        'v': 6,
    }
    sortedColorInstances = sorted(colorInstances.items(), key=lambda x: ColorsPosition[x[0]], reverse=True)
    return sortedColorInstances

def createRobotProgramFromColorInstances(colorInstances):
    colorInstanceString = ""
    for color, instance in colorInstances:
        colorInstanceString += f"{color * instance}"
    return colorInstanceString

if __name__ == '__main__':
    main()

