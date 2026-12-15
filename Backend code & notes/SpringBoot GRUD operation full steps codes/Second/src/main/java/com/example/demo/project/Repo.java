package com.example.demo.project;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface Repo extends JpaRepository<Table1,Long>{
	public List<Table1> findByName(String name);
	
	
}
