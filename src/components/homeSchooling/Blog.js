import React from "react";
import SharedBlog from "../SharedBlog";

// Hand-picked homeschooling and private candidate posts (other pages show the latest posts).
const POSTS = [
    {
        "img": "/images/blogs/homeschooling-in-uae.webp",
        "title": "Homeschooling In The UAE: Private Candidacy Guide 2026",
        "desc": "Homeschooling in the UAE has grown steadily over the past few years, driven by families looking for more fle...",
        "link": "homeschooling-in-uae",
        "width": 300,
        "height": 200
    },
    {
        "img": "/images/blogs/why-homeschooling-is-better.webp",
        "title": "Why Homeschooling Is Better For A Child? 6 Benefits",
        "desc": "Homeschooling has gained significant popularity in recent years, offering families a flexible alternative to traditional...",
        "link": "why-homeschooling-is-better",
        "width": 300,
        "height": 200
    },
    {
        "img": "/images/blogs/what-is-the-difference-between-edexcel-and-cambridge.webp",
        "title": "Edexcel vs Cambridge: Key Differences You Should Know 2026",
        "desc": "If your child’s school just told you they offer Edexcel and you’ve been hearing other parents talk about Cam...",
        "link": "what-is-the-difference-between-edexcel-and-cambridge",
        "width": 300,
        "height": 200
    }
];

const Blog = () => {
    return (
        <SharedBlog
            title="Smarter Learning Starts With The Right Insights"
            posts={POSTS}
        />
    );
};

export default Blog;
