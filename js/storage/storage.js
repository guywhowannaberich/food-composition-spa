import { foodsData } from '../data/foods.js';

const FOODS_KEY = 'spa_custom_foods_v3';
const MEAL_LOG_KEY = 'spa_meal_log_v3';

// 2.10: Бүх хүнсний жагсаалтыг LocalStorage + анхдагч өгөгдлөөс авах
export function getAllFoods() {
  const saved = JSON.parse(localStorage.getItem(FOODS_KEY) || '[]');
  return [...foodsData, ...saved];
}

// 2.12: Хэрэглэгчийн шинээр нэмсэн хүнсийг хадгалах
export function saveNewFood(newFood) {
  const saved = JSON.parse(localStorage.getItem(FOODS_KEY) || '[]');
  const all = getAllFoods();
  const nextId = all.length > 0 ? Math.max(...all.map(f => f.id)) + 1 : 1;
  const foodItem = { id: nextId, ...newFood };
  saved.push(foodItem);
  localStorage.setItem(FOODS_KEY, JSON.stringify(saved));
  return foodItem;
}

// 2.11: Өдрийн хоолны төлөвлөгөө (Meal Log) авах
export function getMealLog() {
  return JSON.parse(localStorage.getItem(MEAL_LOG_KEY) || '[]');
}

// Өдрийн цэсэнд хүнс нэмэх
export function addToMealLog(food, grams = 100) {
  const log = getMealLog();
  log.push({
    entryId: Date.now(),
    foodId: food.id,
    name: food.name,
    category: food.category,
    grams: Number(grams),
    calories: Number(((food.calories * grams) / 100).toFixed(1)),
    protein: Number(((food.protein * grams) / 100).toFixed(1)),
    fat: Number(((food.fat * grams) / 100).toFixed(1)),
    carbs: Number(((food.carbs * grams) / 100).toFixed(1))
  });
  localStorage.setItem(MEAL_LOG_KEY, JSON.stringify(log));
}

// Өдрийн цэснээс устгах
export function removeFromMealLog(entryId) {
  const updated = getMealLog().filter(item => item.entryId !== Number(entryId));
  localStorage.setItem(MEAL_LOG_KEY, JSON.stringify(updated));
}

// Өдрийн цэсийг бүхэлд нь цэвэрлэх
export function clearMealLog() {
  localStorage.removeItem(MEAL_LOG_KEY);
}