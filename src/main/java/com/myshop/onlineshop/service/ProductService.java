package com.myshop.onlineshop.service;

import com.myshop.onlineshop.model.Product;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ProductService {

    private final Map<String, List<Product>> productsByCategory = new HashMap<>();

    public ProductService() {
        initializeDummyData();
    }

    private void initializeDummyData() {
        // TV Collection
        productsByCategory.put("tv", Arrays.asList(
            new Product(1L, "Samsung 4K Smart TV 55\"", 45999.0, "/images/tv/1.jpg", "tv"),
            new Product(2L, "LG OLED TV 65\"", 89999.0, "/images/tv/2.jpg", "tv"),
            new Product(3L, "Sony Bravia 4K 50\"", 58999.0, "/images/tv/3.jpg", "tv"),
            new Product(4L, "Mi LED TV 43\"", 24999.0, "/images/tv/4.jpg", "tv"),
            new Product(5L, "Panasonic 4K UHD TV 55\"", 42999.0, "/images/tv/5.jpg", "tv"),
            new Product(6L, "TCL 4K Smart TV 55\"", 32999.0, "/images/tv/6.jpg", "tv")
        ));

        // T-Shirt Collection
        productsByCategory.put("tshirt", Arrays.asList(
            new Product(1L, "Premium Cotton T-Shirt - Black", 499.0, "/images/tshirt/1.jpg", "tshirt"),
            new Product(2L, "Trendy Graphic T-Shirt - White", 599.0, "/images/tshirt/2.jpg", "tshirt"),
            new Product(3L, "Casual Stripe T-Shirt - Blue", 549.0, "/images/tshirt/3.jpg", "tshirt"),
            new Product(4L, "Fashion Print T-Shirt - Red", 599.0, "/images/tshirt/4.jpg", "tshirt"),
            new Product(5L, "Classic Solid T-Shirt - Green", 449.0, "/images/tshirt/5.jpg", "tshirt"),
            new Product(6L, "Premium Branded T-Shirt - Navy", 799.0, "/images/tshirt/6.jpg", "tshirt")
        ));

        // Sofa Collection
        productsByCategory.put("sofa", Arrays.asList(
            new Product(1L, "Modern L-Shaped Sofa - Grey", 35999.0, "/images/sofa/1.jpg", "sofa"),
            new Product(2L, "Luxury Leather Sofa - Black", 62999.0, "/images/sofa/2.jpg", "sofa"),
            new Product(3L, "Comfortable 3-Seater Sofa - Brown", 28999.0, "/images/sofa/3.jpg", "sofa"),
            new Product(4L, "Contemporary Sofa Set - Beige", 45999.0, "/images/sofa/4.jpg", "sofa"),
            new Product(5L, "Fabric Sofa with Storage - Cream", 39999.0, "/images/sofa/5.jpg", "sofa"),
            new Product(6L, "Premium Reclining Sofa - Charcoal", 72999.0, "/images/sofa/6.jpg", "sofa")
        ));

        // Jeans Collection
        productsByCategory.put("jeans", Arrays.asList(
            new Product(1L, "Slim Fit Blue Jeans", 1299.0, "/images/jeans/1.jpg", "jeans"),
            new Product(2L, "Premium Denim Dark Jeans", 1599.0, "/images/jeans/2.jpg", "jeans"),
            new Product(3L, "Classic Straight Cut Jeans", 1199.0, "/images/jeans/3.jpg", "jeans"),
            new Product(4L, "Skinny Fit Black Jeans", 1399.0, "/images/jeans/4.jpg", "jeans"),
            new Product(5L, "Distressed Blue Jeans", 1499.0, "/images/jeans/5.jpg", "jeans"),
            new Product(6L, "Stretch Comfort Jeans - Grey", 1299.0, "/images/jeans/6.jpg", "jeans")
        ));
    }

    public List<Product> getProductsByCategory(String category) {
        return productsByCategory.getOrDefault(category.toLowerCase(), new ArrayList<>());
    }

    public List<String> getAllCategories() {
        return new ArrayList<>(productsByCategory.keySet());
    }
}
