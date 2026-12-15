package com.example.demo.project;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;

@Entity
public class BrandE {
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int bid;
	
	private String bname;
	
	private String blocation;
	
	@OneToOne(cascade=CascadeType.ALL)
	//@JoinColumn(name ="brand_Prod_List")
	private ProductE BrandsprodList;

	public int getBid() {
		return bid;
	}

	public void setBid(int bid) {
		this.bid = bid;
	}

	public String getBname() {
		return bname;
	}

	public void setBname(String bname) {
		this.bname = bname;
	}

	public String getBlocation() {
		return blocation;
	}

	public void setBlocation(String blocation) {
		this.blocation = blocation;
	}

	public ProductE getBrandsprodList() {
		return BrandsprodList;
	}

	public void setBrandsprodList(ProductE brandsprodList) {
		BrandsprodList = brandsprodList;
	}
	
	
}
