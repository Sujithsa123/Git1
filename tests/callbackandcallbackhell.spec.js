// Call back

// Main Function
function greet(callback)
{
  console.log("Hello bro, welcome to javascript class");
  callback();
}

// Sub Function
function display()
{
  console.log("How are you?");
}

greet(display);

function add(a, b, callback)
{
  console.log(a+b);
  callback();
}

function total()
{
  console.log("Total");
}

add(100, 250, total);

function shop(callback)
{
  console.log("Vegtable Shop");
  callback();
}

function discount()
{
  console.log("You will have 15% discount");
}

shop(discount);

function phone(model1, price, callback)
{
  // console.log(model1, price);
  console.log(model1);
  console.log(price);
  callback();
}

function offer()
{
  console.log("Pongal Offer");
}

phone("Iphone", 80000, offer);
phone("Samsung", 70000, offer);

function num(num1, num2, callback)
{
  let multiply = num1*num2;
  callback(multiply);
}

function mul(value)
{
  console.log(value);
}

num(10, 20, mul);

function sem(paper1, paper2, paper3, callback)
{
  let total = paper1 + paper2 + paper3;
  let avg = total/3;
  callback(avg);
}

function average(num)
{
  console.log(num);
}
sem(98, 89, 78, average);


// call back hell
function selectProduct(callback)
{
  console.log("Kindly select the product");
  callback();
}

function addToCart(callback)
{
  console.log("Your product added to the cart");
  callback();
}

function payment(callback)
{
  console.log("Kindly complete the payment");
  callback();
}

function liveStatus(callback)
{
  console.log("You can able to see the live status");
  callback();
}

function deliviery()
{
  console.log("Product is successfully delivered");
}

selectProduct( () => {
  addToCart( () => {
    payment( () => {
      liveStatus( () => {
        deliviery( () => {

        })
      })
    })
  })
})