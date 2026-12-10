using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ReactBookmarkManager.Data;

namespace ReactBookmarkManager.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookmarksController : ControllerBase
    {
        private readonly string _connectionString;
        public BookmarksController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [HttpPost("add")]
        public void AddBookmark(Bookmark bookmark)
        {
            var repo = new BookmarkRepository(_connectionString);
            repo.Add(bookmark);
        }

        [HttpPost("update")]
        public void UpdateBookmark(Bookmark bookmark)
        {
            var repo = new BookmarkRepository(_connectionString);
            repo.Update(bookmark);
        }

        [HttpPost("delete")]
        public void DeleteBookmark(Bookmark bookmark)
        {
            var repo = new BookmarkRepository(_connectionString);
            repo.Delete(bookmark);  
        }

        [HttpGet("getuserbookmarks")]
        public List<Bookmark> GetUserBookmarks(int userId)
        {
            var repo = new BookmarkRepository(_connectionString);
            return repo.GetUserBookmarks(userId);
        }

        [HttpGet("gettopfive")]
        public List<TopBookmark> GetTopFive()
        {
            var repo = new BookmarkRepository(_connectionString);
            return repo.GetTopFive();
        }
    }
}
