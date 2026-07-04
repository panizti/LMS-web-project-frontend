"use client";

import { useCourses } from "@/hooks/useCourses";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CourseListProps {
  isAdmin: boolean;
  onEdit: (id: string) => void;
}

export function CourseList({ isAdmin, onEdit }: CourseListProps) {
  const { coursesQuery, deleteCourseMutation } = useCourses();

  if (coursesQuery.isLoading) return <p>در حال بارگذاری...</p>;
  if (coursesQuery.isError) return <p>خطا در گرفتن لیست دروس</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>کد</TableHead>
          <TableHead>عنوان</TableHead>
          <TableHead>واحد</TableHead>
          {isAdmin && <TableHead>عملیات</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {coursesQuery.data?.map((course) => (
          <TableRow key={course.id || (course as any)._id}>
            <TableCell>{course.code}</TableCell>
            <TableCell>{course.title}</TableCell>
            <TableCell>{course.units}</TableCell>
            {isAdmin && (
              <TableCell className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit(course.id || (course as any)._id)}
                >
                  ویرایش
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteCourseMutation.mutate(course.id || (course as any)._id)}
                >
                  حذف
                </Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
