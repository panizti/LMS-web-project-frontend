"use client";

import { useEffect, useState } from "react";
import { useCourses } from "@/hooks/useCourses";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { CourseDto } from "@/types/courses";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

interface CourseFormProps {
  open: boolean;
  onClose: () => void;
  editId?: string | null;
}

export function CourseForm({ open, onClose, editId }: CourseFormProps) {
  const { createCourseMutation, updateCourseMutation, courseByIdQuery } =
    useCourses();
  const [form, setForm] = useState<CourseDto>({
    title: "",
    code: "",
    teacherId: "",
    units: 0,
  });

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosInstance.get("/users");
      return res.data;
    },
  });

  const teachers = users?.filter((user: any) => user.role === "teacher") || [];

  const courseQuery = courseByIdQuery(editId || "");

  useEffect(() => {
    if (courseQuery?.data && editId) {
      setForm({
        title: courseQuery.data.title,
        code: courseQuery.data.code,
        teacherId: courseQuery.data.teacherId,
        units: courseQuery.data.units,
      });
    } else {
      setForm({ title: "", code: "", teacherId: "", units: 0 });
    }
  }, [courseQuery?.data, editId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.type === "number" ? Number(e.target.value) : e.target.value,
    }));
  };

  const handleSubmit = () => {
    if (editId) {
      updateCourseMutation.mutate({ id: editId, data: form });
    } else {
      createCourseMutation.mutate(form);
    }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editId ? "ویرایش درس" : "افزودن درس"}</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Input
            name="title"
            placeholder="عنوان"
            value={form.title}
            onChange={handleChange}
          />
          <Input
            name="code"
            placeholder="کد"
            value={form.code}
            onChange={handleChange}
          />

          <select
            name="teacherId"
            value={form.teacherId}
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">انتخاب استاد...</option>
            {teachers.map((teacher: any) => (
              <option
                key={teacher.id || teacher._id}
                value={teacher.id || teacher._id}
              >
                {teacher.username || teacher.name}
              </option>
            ))}
          </select>

          <Input
            type="number"
            name="units"
            placeholder="واحد"
            value={form.units || ""}
            onChange={handleChange}
          />
          <Button onClick={handleSubmit}>
            {editId ? "ذخیره تغییرات" : "ایجاد"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
