"use client";

import { useState,useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CourseList } from "./CourseList";
import { CourseForm } from "./CourseForm";

export default function CoursesPage() {
  const { profileQuery } = useAuth();
  
  const user = profileQuery.data;
  const isAdmin = user?.role === "admin";
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editCourseId, setEditCourseId] = useState<string | null>(null);

  const handleOpenCreate = () => {
    setEditCourseId(null);
    setIsFormOpen(true);
  };
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; 
  }
  const handleOpenEdit = (id: string) => {
    setEditCourseId(id);
    setIsFormOpen(true);
  };

  if (profileQuery.isLoading) return <div>در حال بارگذاری...</div>;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>لیست دروس</CardTitle>
          {isAdmin && (
            <Button onClick={handleOpenCreate}>افزودن درس جدید</Button>
          )}
        </CardHeader>
        <CardContent>
          <CourseList isAdmin={isAdmin} onEdit={handleOpenEdit} />
        </CardContent>
      </Card>

      {isAdmin && (
        <CourseForm
          open={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          editId={editCourseId}
        />
      )}
    </div>
  );
}
