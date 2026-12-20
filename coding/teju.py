#LIST
data = ["teju", "hima", "chinnu", "vinnu", "aswini", "sai"]
data[3] = "chinnari"
print(data)
print(data[int(0.3)])
print(data[-1])

#TUPLE
names = ("teju", "hima", "chinnu", "vinnu", "aswini", "sai")
print(names[1:4])
print(names)
update = list(names)
print(type(update))
print(names)
print(data)
print(type(names))
print(type(data))

#SET
numbers = {10, 20, 30, 20, 40, 10, 50, 60, 40, 70, 80}
print(numbers)
digits = set([1, 2, 3, 4, 5])
print(type(digits))
print(type(numbers))

#DICTIONARY
details = {"name": "teju", "age": 20, "grade": "A", "gender": "female"}
print(details)
print(details["name"])
details["age"] = 24
print(details) 

#list methods
roles = ["developer", "tester", "manager", "designer"]
roles.append("analyst")
print(roles)
roles.insert(2, "architect")
print(roles)
roles.extend(["lead", "intern"])
print(roles)
roles.remove("tester")
print(roles)
roles.pop(3)
print(roles)
print(roles.index("manager"))
print(roles.count("developer"))
print(roles.count("tester"))
roles.sort()
print(roles)
roles.reverse()
print(roles)
roles.copy()
print(roles)