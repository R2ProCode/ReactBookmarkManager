using Microsoft.AspNetCore.Authorization;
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

        [Authorize]
        [HttpPost("add")]
        public void AddBookmark(Bookmark bookmark)
        {
            var repo = new BookmarkRepository(_connectionString);
            bookmark.UserId = GetCurrentUser().Id;
            repo.Add(bookmark);
        }

        [Authorize]
        [HttpPost("update")]
        public void UpdateBookmark(Bookmark bookmark)
        {
            var user = GetCurrentUser();
            var repo = new BookmarkRepository(_connectionString);
            if (bookmark.UserId != user.Id)
            {
                return;
            }
            repo.Update(bookmark);
        }

        [Authorize]
        [HttpPost("delete")]
        public void DeleteBookmark(Bookmark bookmark)
        {
            var user = GetCurrentUser();
            var repo = new BookmarkRepository(_connectionString);
            if (bookmark.UserId != user.Id)
            {
                return;
            }
            repo.Delete(bookmark);
        }

        [Authorize]
        [HttpGet("getuserbookmarks")]
        public List<Bookmark> GetUserBookmarks()
        {
            var repo = new BookmarkRepository(_connectionString);
            return repo.GetUserBookmarks(GetCurrentUser().Id);
        }

        [HttpGet("gettopfive")]
        public List<TopBookmark> GetTopFive()
        {
            var repo = new BookmarkRepository(_connectionString);
            return repo.GetTopFive();
        }

        private User GetCurrentUser()
        {
            var userRepo = new UserRepository(_connectionString);
            var user = userRepo.GetByEmail(User.Identity.Name);
            return user;
        }
    }
}
