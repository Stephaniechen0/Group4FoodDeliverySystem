package com.group4.entity;

public class CartItem {
	private int id;
	private int dishId;
	private int restaurantId;
	private String restaurantName;
	private String dishName;
	private double price;
	private int quantity;
	
	public CartItem() {
		
	}
	
	public CartItem(int id, int dishId, int restaurantId, String restaurantName, String dishName, double price, int quantity) {
		super();
		this.id = id;
		this.dishId = dishId;
		this.restaurantId = restaurantId;
		this.restaurantName = restaurantName;
		this.dishName = dishName;
		this.price = price;
		this.quantity = quantity;
	}
	
	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public int getDishId() {
		return dishId;
	}

	public void setDishId(int dishId) {
		this.dishId = dishId;
	}

	public int getRestaurantId() {
		return restaurantId;
	}

	public void setRestaurantId(int restaurantId) {
		this.restaurantId = restaurantId;
	}

	public String getRestaurantName() {
		return restaurantName;
	}

	public void setRestaurantName(String restaurantName) {
		this.restaurantName = restaurantName;
	}

	public String getDishName() {
		return dishName;
	}

	public void setDishName(String dishName) {
		this.dishName = dishName;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public int getQuantity() {
		return quantity;
	}

	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}
}
