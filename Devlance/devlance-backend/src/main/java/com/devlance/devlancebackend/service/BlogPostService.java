package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.BlogPost;
import com.devlance.devlancebackend.repository.BlogPostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BlogPostService {
    private final BlogPostRepository blogPostRepository;

    public List<BlogPost> getAll() {
        return blogPostRepository.findAll();
    }

    public BlogPost getById(Long id) {
        return blogPostRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("BlogPost not found"));
    }

    public BlogPost create(BlogPost blogPost) {
        return blogPostRepository.save(blogPost);
    }

    public BlogPost update(Long id, BlogPost blogPost) {
        BlogPost existing = getById(id);
        existing.setTitle(blogPost.getTitle());
        existing.setContent(blogPost.getContent());
        existing.setAuthor(blogPost.getAuthor());
        existing.setImageUrl(blogPost.getImageUrl());
        existing.setTags(blogPost.getTags());
        return blogPostRepository.save(existing);
    }

    public void delete(Long id) {
        blogPostRepository.deleteById(id);
    }
}
