Z3 is a powerful theorem prover and solver commonly used for problem-solving by security researchers. The Microsoft Research team developed Z3 which has become a go-to tool for solving satisfiability modulo theories(SMT) problems, including linear, non-linear arithmetic, etc. Z3 is also applicable in other areas such as software/hardware verification and testing, constraint solving, analysis of hybrid systems, Program Analysis, etc.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.150|kali|password|

For VPN access steps see the Rules section.

## **TERMINOLOGIES**

### What is SMT

Satisfiability Modulo Theories (SMT) is the problem of determining whether a mathematical formula is satisfiable. SMT involves checking whether a given logical formula `F` is satisfiable in the context of some background theory that constrains the interpretation of the symbols used in F. For instance, we can say that a formula F is satisfiable if an interpretation makes F true. Consider the following formula:

```
a + b > 3 and a < 0 and b > 0
```

The above formula is satisfiable because the interpretation `a= -1 and b = 4` makes the formula true. If the formula F does not have values of a and b that meet the conditions, then the formula can be considered unsatisfiable.

### What is SAT

As the name implies, SAT(Boolean Satisfiability Problem) solvers revolve around Boolean variables i.e. `true` or `false`. They work specifically with propositional logic, which involves only Boolean variables and logical connectives (AND, OR, NOT, etc.).

In essence, SAT solvers process Boolean expressions, determining if there exist feasible assignments to the Boolean variables that make the expression evaluate to `true` (or `satisfiable`). Conversely, when no such assignments exist, the SAT solver returns `false` (or `unsatisfiable`).

## **INSTALLING Z3**

Z3 is open-source and supports C, .Net, Python, and OCaml APIs. In this tutorial, we will utilize the Z3 API in Python. Installing Z3 in Linux is fairly easy and can be achieved by running the following `pip3` command since we are going to be using `python3` for this tutorial

```
pip3 install z3-solver
```

> Z3 is already installed in this lab and there is no need to re-install it.

Once installed, Z3 can be imported into Python using `from z3 import *`

## **HOW Z3 WORKS**

Z3 thrives in navigating through a set of constraints and conditions to identify a feasible solution if it exists. In some cases, some mathematical problems may not have a solution and are considered unsatisfiable. The versatility and use cases of z3 extend to diverse security domains with the common ones being solving problems in encryption, keygen generation, and binary exploitation. Z3 can also be embedded within more generic programs to solve specific problems.

## **DATA TYPES**

Z3 supports various data types that can be used to model and solve different problems. Some of the data types supported by the Z3 Python API include (but not limited to):

- **Integer (Int)** - Represents integer values and supports arithmetic operations like addition, subtraction, and comparison. e.g. `5`, `-3`, or `42`.
    
- **Boolean (Bool)** - Represents Boolean values (`True` and `False`) and allows logical operations such as `And`, `Or`, and `Not`.
    
- **Real (Real)** - Represents real (floating-point) numbers and supports arithmetic operations and comparisons e.g. `3.14`, `-2.71`, or `0.5`.
    
- **Bit-vector (BitVec)** - Represents bit-vectors of a fixed size and allows bitwise operations and binary arithmetic. e.g. `BitVec('a', 8)` could represent 8-bit values like `0b01010101` or `0xFF`.
    
- **Array (Array)** - Represents arrays with indexed elements, enabling storage and retrieval of values based on integer indices e.g. `Array('arr', IntSort(), IntSort())` where `arr[0]` might hold an integer value like `10`
    

For example, we can provide Z3 with the following formula and Z3 will check whether the formula is satisfiable. If satisfiable, it will find the values of x and y.

```
x + y = 10
```

## **Lab 1: Example 1**

- Launch a terminal and navigate to the `~/examples` directory. Run the `example1.py` file which contains the following code
    

```
cd examples

cat example1.py


python3 example1.py
```

```
# Importing the z3 module 
from z3 import *  

# Create two variables for x and y
x=Int('x') # makes sure that the Python variable called x points to the Z3 variable called ‘x’
y=Int('y') # makes sure that the Python variable called y points to the Z3 variable called ‘y’

s = Solver()
s.add(x + y == 10) # Specify the formula/criteria/condition to be met
if s.check() == sat: # Check whether the problem has a solution/ is satisfiable
	print(s.model()) # if satisfiable, we can call model() to fetch the results
else:
	print(f"Not satisfiable")
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/a2351490_example1.png)

From the formula above, the values of x and y could also be `x=1, y=9` or `x=3, y=7`, `x=5, y=5`, `x=6, y=4` etc. We can provide more conditions that can make our results more specific. Z3 can solve for values where multiple conditions/constraints are specified e.g.

```
y > 6
x > 2
x + y == 10 
```

## **Lab 2: Example 2**

- We can pass more than one condition to fine-tune our results. For example in our previous example, we could filter for values of x and y where `x > 2` and `y > 6`
    
- Launch a terminal and navigate to the `~/examples` directory. Run the `example2.py` file which contains the code below.
    

```
cat example2.py

python3 example2.py
```

```
from z3 import *  


x=Int('x') 
y=Int('y') 

s = Solver()
s.add(x + y == 10) 

# Add a condition that x should be greater than 2 and y should be greater than 6
s.add(x > 2) 
s.add(y > 6)

if s.check() == sat: 
	print(s.model())
else:
	print(f"Not satisfiable")
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/1184088b_example2.png)

## **Lab 3: Example 3**

- Z3 allows operation on Boolean-based conditions. In the example below, we specify that `x and y` should be evaluated as true and that the value of x should be inverted i.e`Not(x)` . This operation results in x being false and y remaining as true.
    
- Launch a terminal and navigate to the `~/examples` directory. Run the `example3.py` file which contains the following code
    

```
cat example3.py

python3 example3.py
```

```
from z3 import *

# Create a solver instance
s = Solver()

# Define boolean variables
x = Bool('x')
y = Bool('y')

# Add constraints
s.add(Or(x, y))  # x or y must be true
s.add(Not(x))    # x must be false

# Check satisfiability and print the model if satisfiable
if s.check() == sat:
    print("Boolean Model found:")
    print(s.model())
else:
    print("No solution")
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/32716600_example3.png)

## **Lab 4: Example 4**

- Z3 also allows operation on floating point or decimal values. The conditions specified in the code below, try to determine two values which when divided result to `2.5`
    
- Launch a terminal and navigate to the `~/examples` directory. Run the `example4.py` file which contains the following code
    

```
cat example4.py

python3 example4.py
```

```
from z3 import *

# Create a solver instance
s = Solver()

# Define real variables
x = Real('x')
y = Real('y')

# Add constraints
s.add(y > 1) 
s.add(x - y > 0) 
s.add(x / y == 2.5)  # x divided by y must equal 2.5

# Check satisfiability and print the model if satisfiable
if s.check() == sat:
    print("Real Model found:")
    print(s.model())
else:
    print("No solution")
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/2d45e6ec_example4.png)

## **Lab 5: Example 5**

- Z3 supports Bit Vector (BitVec) values. `BitVec` represents bit-vector types, where each variable can hold an 8-bit value (0 to 255).
    
- Launch a terminal and navigate to the `~/examples` directory. Run the `example5.py` file which contains the following code:
    

```
cat example5.py

python3 example5.py
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/2d24e1c8_example5.png)

- From the code above:
    
    - The condition is `(a & b) | ~a == BitVecVal(0xFF, 8)`
        
    - `a & b` is the bitwise AND operation between `a` and `b`.
        
    - `~a` is the bitwise NOT operation on `a`, which inverts all the bits of `a`.
        
    - `BitVecVal(0xFF, 8)` creates a bit-vector constant with the value `0xFF` (which is 255 in decimal) and 8 bits.
        
    - The constraint requires that the result of `(a & b) | ~a` should be equal to `0xFF`. This means that when you perform the bitwise OR operation between `(a & b)` and `~a`, the result should be `0xFF`.
        
    - `~a` needs to have `1` in all bit positions to ensure that `0xFF` is achieved after the OR operation.
        

## **Lab 5: Practical Example**

- Consider the following logical puzzle. Z3 can be used to solve for the circle, triangle, square, and star.
    

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/6f01ed5f_question.jpg)

- Launch a terminal and navigate to the `~/examples` directory. Run the `solution.py` file which contains the following code
    

```
cat solution.py

python3 solution.py
```

```
#! /usr/bin/python3
from z3 import *

# Create variables for each shape
circle=Int("circle")
triangle=Int("triangle")
square=Int("square")
star=Int("star")


# Create a solver class and add the conditions
s=Solver()
s.add(circle + triangle == 8)
s.add(star - square == square)
s.add(circle - triangle == 4)
s.add(square + star == 12)


# Find values that match the conditions
if s.check() == sat:
	print(s.model())
else:
	print("Could not find a solution")
```

![](https://cdn.cyberranges.com/public/user/669767b8b566010076a5fb34/f7dfa67d_solution.png)

## **CONCLUSION**

In conclusion, Z3 is a versatile and powerful tool for solving logical formulas and constraints, making it indispensable in various fields such as constraint solving, and optimization. By leveraging its robust capabilities, users can model complex systems, reason about their properties, and discover solutions that satisfy intricate requirements.