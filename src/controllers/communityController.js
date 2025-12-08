const prisma = require('../prismaClient');


// READ with Search, Filter, Sort, Pagination
exports.getPosts = async (req, res) => {
  try {
    const { page = 1, limit = 5, search, category, sort = 'desc' } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build the query object
    const where = {};
    
    // 1. Searching (by title or content)
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    // 2. Filtering (by category)
    if (category && category !== 'All') {
      where.category = category;
    }

    // Execute Query
    const posts = await prisma.post.findMany({
      where,
      // 3. Sorting (by Date)
      orderBy: { createdAt: sort === 'asc' ? 'asc' : 'desc' },
      // 4. Pagination
      skip: parseInt(skip),
      take: parseInt(limit),
      include: { user: { select: { name: true } } } // Get author name
    });

    // Get total count for pagination UI
    const totalPosts = await prisma.post.count({ where });

    res.json({
      data: posts,
      pagination: {
        total: totalPosts,
        page: parseInt(page),
        pages: Math.ceil(totalPosts / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching posts' });
  }
};

// CREATE
exports.createPost = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    const post = await prisma.post.create({
      data: { title, content, category, userId: req.user.userId }
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Error creating post' });
  }
};

// UPDATE
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category } = req.body;
    
    // Check ownership
    const existing = await prisma.post.findFirst({ where: { id: parseInt(id), userId: req.user.userId }});
    if (!existing) return res.status(403).json({ error: 'Not authorized' });

    const updated = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { title, content, category }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Error updating post' });
  }
};

// DELETE
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    // Check ownership
    const existing = await prisma.post.findFirst({ where: { id: parseInt(id), userId: req.user.userId }});
    if (!existing) return res.status(403).json({ error: 'Not authorized' });

    await prisma.post.delete({ where: { id: parseInt(id) } });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error deleting post' });
  }
};
