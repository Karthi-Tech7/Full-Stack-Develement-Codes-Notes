package com.example.demo.project;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ProductE {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long prodidp;
	
	private String prodname;
	
	private int prodprice;

	public Long getProdidp() {
		return prodidp;
	}

	public void setProdidp(Long prodidp) {
		this.prodidp = prodidp;
	}

	public String getProdname() {
		return prodname;
	}

	public void setProdname(String prodname) {
		this.prodname = prodname;
	}

	public int getProdprice() {
		return prodprice;
	}

	public void setProdprice(int prodprice) {
		this.prodprice = prodprice;
	}
	
	
	
}
