using ProductApi.DTOs;
using ProductApi.Models;

namespace ProductApi.Services
{
    public interface IProductService
    {
        Task<List<Product>> GetAllAsync();
        Task<Product> AddAsync(ProductDto productDto);
        Task<Product?> UpdateAsync(int id, ProductDto dto);
        Task<bool> DeleteAsync(int id);
    }
}