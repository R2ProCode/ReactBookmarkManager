using System;
using System.Collections.Generic;
using System.Text;

namespace ReactBookmarkManager.Data
{
    public class BookmarkRepository
    {
        private readonly string _connectionString;
        public BookmarkRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        public void Add(Bookmark bookmark)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Bookmarks.Add(bookmark);
            context.SaveChanges();
        }

        public void Update(Bookmark bookmark)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Bookmarks.Update(bookmark);
            context.SaveChanges();
        }

        public void Delete(Bookmark bookmark)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Bookmarks.Remove(bookmark);
            context.SaveChanges();
        }

        public List<Bookmark> GetUserBookmarks(int userId)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            return context.Bookmarks.Where(b => b.UserId == userId).ToList();
        }

        public List<TopBookmark> GetTopFive()
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            return context.Bookmarks
                .GroupBy(b => b.Url)
                .Select(g => new TopBookmark
                {
                    Url = g.Key,
                    Count = g.Select(b => b.UserId).Distinct().Count()
                })
                .OrderByDescending(x => x.Count)
                .Take(5)
                .ToList();
        }
    }
}
