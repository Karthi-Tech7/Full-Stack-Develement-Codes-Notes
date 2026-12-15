package com.example.demo.project;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import org.hibernate.mapping.Table;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ServiceAll {
	
	@Autowired
	public Repo rp;
	
	public List<Table1> serReadAllUsers(){
		return rp.findAll();
	}
	
	public Table1 callpost(Table1 data) {
		return rp.save(data);
	}
	
	public List<Table1> multi(List<Table1> data){
		return rp.saveAll(data);
	}
	
	public Table1 readById(Long id) {
		return rp.findById(id).orElse(null);
	}
	
	public List<Table1> serReadName(String name){
		return rp.findByName(name);
	}
	
	public Table1 method202(Table1 data) {
		try {
			Thread.sleep(5000);
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		Table1 callpost = this.callpost(data);
		return callpost;
	}
	
	public Table1 getmethod403(Long id) {
		Optional<Table1> byId = rp.findById(id);
		if(byId.isPresent())
		{
			return byId.get();
		}
		else {
			return null;
		}
	}
	
	public Table1 putmethod(Long id,Table1 newdata)
	{
		boolean exid = rp.existsById(id);
		if(exid) {
			Table1 table1 = rp.findById(id).get();
			
			table1.setName(newdata.getName());
			table1.setUsername(newdata.getUsername());
			table1.setEmail(newdata.getEmail());
			table1.setPassword(newdata.getPassword());
			
			Table1 save = rp.save(table1);
			return save;
		}
		else {
			return null;
		}
		
	}
	
	public Table1 patch(Long id,Map<String,Object> newdata)
	{
		boolean exid = rp.existsById(id);
		if(exid) {
			Table1 table1 = rp.findById(id).get();
			Set<String> ke = newdata.keySet();
			for(String key:ke)
			{
				switch(key) {
				case "name":{
					table1.setName(newdata.get(key).toString());
					break;
				}
				case "username":{
					table1.setUsername(newdata.get(key).toString());
					break;
				}
				case "email":{
					table1.setEmail(newdata.get(key).toString());
					break;
				}
				case "password":{
					table1.setPassword(newdata.get(key).toString());
					break;
				}
				default:{
					throw new IllegalArgumentException();
				}
				}
			}
			Table1 save = rp.save(table1);
			return save;
		}
		else {
			return null;
		}
		
	}
	public void delete(Long id) {
		rp.deleteById(id);
	}
	
	
	@Autowired
	public JoinRepo brand;
	
	public List<BrandE> jointable(){
		return brand.findAll();
	}
	
	public BrandE addtable(BrandE data)
	{
		return brand.save(data);
	}
	
	
	
}
