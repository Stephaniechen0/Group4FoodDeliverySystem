package com.group4.entity;

public class Restaurant {

	private Long id;
	private String name;
	private String cuisine;
	private double rating;

	public Restaurant() {
	}

	public Restaurant(Long id, String name, String cuisine, double rating) {
		this.id = id;
		this.name = name;
		this.cuisine = cuisine;
		this.rating = rating;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getCuisine() {
		return cuisine;
	}

	public void setCuisine(String cuisine) {
		this.cuisine = cuisine;
	}

	public double getRating() {
		return rating;
	}

	public void setRating(double rating) {
		this.rating = rating;
	}

}
