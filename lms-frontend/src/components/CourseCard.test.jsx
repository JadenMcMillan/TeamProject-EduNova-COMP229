import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CourseCard } from './CourseCard';

// fake course for the test
const course = {
  _id: '1',
  code: 'COMP229',
  title: 'My Test Course',
  description: 'This is my test course.',
  category: 'Web Development',
  level: 'beginner',
  price: 0,
  instructor: { name: 'Sara' },
  lessons: [{ title: 'one' }, { title: 'two' }],
  enrollmentCount: 5,
  enrolled: false,
};

describe('CourseCard test', () => {
  it('show the course title', () => {
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>
    );
    expect(screen.getByText('My Test Course')).toBeInTheDocument();
  });

  it('show the teacher name', () => {
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>
    );
    expect(screen.getByText('Sara')).toBeInTheDocument();
  });

  it('show number of lessons', () => {
    render(
      <MemoryRouter>
        <CourseCard course={course} />
      </MemoryRouter>
    );
    expect(screen.getByText('2 lessons')).toBeInTheDocument();
  });

  it('show Enrolled if student is enrolled', () => {
    render(
      <MemoryRouter>
        <CourseCard course={{ ...course, enrolled: true }} />
      </MemoryRouter>
    );
    expect(screen.getByText('Enrolled')).toBeInTheDocument();
  });
});