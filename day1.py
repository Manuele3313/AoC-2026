def main():
    idOccurances = {}
    with open('inputs/day1.txt', 'r') as f:
        lines = f.readlines()
        while lines:
            line = lines.pop(0).strip()
            if not line:
                continue
            number = int(line)
            idOccurances[number] = idOccurances.get(number, 0) + 1

    sortedIdOccurances = sorted(idOccurances.items(), key=lambda x: x[1], reverse=True)
    
    threeMostUsedIds = sortedIdOccurances[:3]
    threeLeastUsedIds = sortedIdOccurances[-3:]

    print(f"The three most used Ids multiplied together are: {multiplyDictionaryKeys(threeMostUsedIds)}")
    print(f"The three least used Ids multiplied together are: {multiplyDictionaryKeys(threeLeastUsedIds)}")

def multiplyDictionaryKeys(dictionary):
    result = 1
    for id, _ in dictionary:
        result *= id

    return result

if __name__ == '__main__':
    main()

