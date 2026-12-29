package com.group4.entity;

public class Dish {
	private String id;
	private int restaurantId;
	private String name;
	private String category;
	private double price;
	private boolean isVeg;

	public Dish() {
	}

	public Dish(String id, int restaurantId, String name, String category, double price, boolean isVeg) {
		this.id = id;
		this.restaurantId = restaurantId;
		this.name = name;
		this.category = category;
		this.price = price;
		this.isVeg = isVeg;
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public int getRestaurantId() {
		return restaurantId;
	}

	public void setRestaurantId(int restaurantId) {
		this.restaurantId = restaurantId;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public boolean getIsVeg() {
		return isVeg;
	}

	public void setIsVeg(boolean isVeg) {
		this.isVeg = isVeg;
	}
}