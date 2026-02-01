function calculateBMI(weight, height) {
  let bmiValue = weight / (height * height);
  let bmi = bmiValue.toFixed(2);
  let category = "";

  if (bmiValue < 18.5) {
    category = "ผอม";
  } else if (bmiValue < 25) {
    category = "ปกติ";
  } else if (bmiValue < 30) {
    category = "อ้วน";
  } else {
    category = "อ้วนมาก";
  }

  return {
    bmi: bmi,
    category: category
  };
}
let weight = 70;   
let height = 1.75; 

let result = calculateBMI(weight, height);
console.log(result);
