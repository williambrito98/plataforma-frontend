import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        category: "bg-badge text-badge-foreground",
        idle: "bg-secondary text-success-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        error: "bg-error text-error-foreground",
        info: "bg-info text-info-foreground",
      },
      category: {
        fiscal: "",
        pessoal: "",
        contabil: "",
        trabalhista: "",
        idle: "",
        success: "",
        warning: "",
        error: "",
        info: "",
      },
    },
    defaultVariants: {
      variant: "category",
      category: "fiscal",
    },
  },
);

const badgeDotVariants = cva("size-1.5 shrink-0 rounded-full", {
  variants: {
    variant: {
      category: "",
      idle: "bg-dot-success-foreground",
      success: "bg-dot-success-foreground",
      warning: "bg-dot-warning-foreground",
      error: "bg-dot-error-foreground",
      info: "bg-dot-info-foreground",
    },
    category: {
      fiscal: "bg-category-fiscal",
      pessoal: "bg-category-pessoal",
      contabil: "bg-category-contabil",
      trabalhista: "bg-category-trabalhista",
      idle: "",
      success: "",
      warning: "",
      error: "",
      info: "",
    },
  },
  defaultVariants: {
    variant: "category",
    category: "fiscal",
  },
});

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    showDot?: boolean;
  };

function Badge({
  className,
  variant = "category",
  category = "fiscal",
  showDot = true,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, category }), className)}
      {...props}
    >
      {showDot ? (
        <span className="relative inline-flex size-1.5 shrink-0">
          <span
            data-slot="badge-ping"
            aria-hidden
            className={cn(
              "absolute inset-0 rounded-full opacity-75",
              badgeDotVariants({ variant, category }),
            )}
          />
          <span
            data-slot="badge-dot"
            aria-hidden
            className={cn(
              "relative z-10 size-1.5 rounded-full",
              badgeDotVariants({ variant, category }),
            )}
          />
        </span>
      ) : null}
      {children}
    </span>
  );
}

export { Badge, badgeVariants, badgeDotVariants };
export type { BadgeProps };
