"use client";
import {
  getUsersByRole,
  updateUserRole,
} from "@/actions/role.action";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@/components/ui/combobox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getStaffList } from "@/actions/user.action";
import { User } from "@/types/user.type";
import { useRouter } from "next/navigation";
import { DialogClose } from "radix-ui/dialog";
import React, { Fragment, useEffect, useState } from "react";
import { toast } from "sonner";
import { Role } from "@/types/role.type";

type AddRoleModalProps = {
  children: Readonly<React.ReactNode>;
  role: Role;
};

type StaffOption = {
  id: number;
  email: string;
};

export default function AddUserRoleModal({
  children,
  role,
}: AddRoleModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = React.useState<StaffOption[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const staffUsers = await getStaffList();
      if (staffUsers) {
        setUsers(staffUsers);
      }
      const usersRoles = await getUsersByRole(role.id);
      if (Array.isArray(usersRoles)) {
        setValue(
          usersRoles.map((val: { userId: number; user: User }) => ({
            id: val.userId,
            email: val.user.email,
          })),
        );
      }
    };
    if (open) {
      fetchUsers();
    }
  }, [open, role.id]);

  const staffOptions: StaffOption[] = users.map((u) => ({
    id: u.id,
    email: u.email,
  }));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add User To Role</DialogTitle>
        </DialogHeader>
        <form
          action={async (formdata: FormData) => {
            const response = await updateUserRole(formdata, role.id);
            if (!response.success) {
              toast.error("Update user role failed");
            } else {
              toast.success("Update user role success");
              setOpen(false);
              router.refresh();
              router.push("/admin/roles");
            }
          }}
        >
          <div className="mb-3">
            <label>Users</label>
            <Combobox<StaffOption, true>
              items={staffOptions}
              multiple
              value={value}
              isItemEqualToValue={(item, selected) => item.id === selected.id}
              itemToStringLabel={(item) => item.email}
              onValueChange={(val) => {
                setValue(val);
              }}
            >
              <ComboboxChips>
                <ComboboxValue>
                  {value.map((item) => (
                    <Fragment key={item.id}>
                      <ComboboxChip key={item.id}>{item.email}</ComboboxChip>
                      <input type="hidden" name="users" value={item.id} />
                    </Fragment>
                  ))}
                </ComboboxValue>
                <ComboboxChipsInput placeholder="Select users..." />
              </ComboboxChips>
              <ComboboxContent style={{ pointerEvents: "auto" }}>
                <ComboboxEmpty>No items found.</ComboboxEmpty>
                <ComboboxList>
                  {(item: StaffOption) => (
                    <ComboboxItem key={item.id} value={item}>
                      {item.email}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
          <div className="flex gap-2 mt-3">
            <Button>Save</Button>
            <DialogClose asChild>
              <Button type="button" variant={"destructive"}>
                Close
              </Button>
            </DialogClose>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
