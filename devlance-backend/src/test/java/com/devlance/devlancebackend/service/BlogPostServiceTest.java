package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.BlogPost;
import com.devlance.devlancebackend.repository.BlogPostRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BlogPostServiceTest {
    @Mock
    private BlogPostRepository blogPostRepository;
    @InjectMocks
    private BlogPostService blogPostService;

    @Test
    void getAll_Success() {
        BlogPost post1 = new BlogPost();
        post1.setId(1L);
        post1.setTitle("Post 1");

        BlogPost post2 = new BlogPost();
        post2.setId(2L);
        post2.setTitle("Post 2");

        when(blogPostRepository.findAll()).thenReturn(Arrays.asList(post1, post2));

        List<BlogPost> posts = blogPostService.getAll();

        assertEquals(2, posts.size());
        verify(blogPostRepository).findAll();
    }

    @Test
    void getById_Success() {
        BlogPost post = new BlogPost();
        post.setId(1L);
        post.setTitle("Test Post");

        when(blogPostRepository.findById(1L)).thenReturn(Optional.of(post));

        BlogPost result = blogPostService.getById(1L);

        assertNotNull(result);
        assertEquals("Test Post", result.getTitle());
    }

    @Test
    void create_Success() {
        BlogPost post = new BlogPost();
        post.setTitle("New Post");

        when(blogPostRepository.save(any(BlogPost.class))).thenReturn(post);

        BlogPost result = blogPostService.create(post);

        assertNotNull(result);
        verify(blogPostRepository).save(post);
    }

    @Test
    void delete_Success() {
        doNothing().when(blogPostRepository).deleteById(1L);

        blogPostService.delete(1L);

        verify(blogPostRepository).deleteById(1L);
    }
}
