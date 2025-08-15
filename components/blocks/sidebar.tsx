"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/* ---------------------------------- Types --------------------------------- */
type SidebarProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof sidebarVariants> & {
    open?: boolean
    setOpen?: React.Dispatch<React.SetStateAction<boolean>>
    collapsible?: boolean | "icon"
  }

type SidebarContextProps = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  sidebarVariant: VariantProps<typeof sidebarVariants>
  collapsible: boolean | "icon"
  toggleSidebar: () => void
}

/* -------------------------------- Variants -------------------------------- */
const sidebarVariants = cva(
  "relative h-screen flex flex-col border-r overflow-hidden transition-all",
  {
    variants: {
      variant: {
        default: "bg-background w-[--sidebar-width]",
        float: "bg-background/80 backdrop-blur-sm border shadow-lg",
      },
      size: {
        default: "md:w-64",
        sm: "md:w-48",
        lg: "md:w-72",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/* ------------------------------- Context ---------------------------------- */
const SidebarContext = React.createContext<SidebarContextProps>({
  open: true,
  setOpen: () => {},
  sidebarVariant: {},
  collapsible: false,
  toggleSidebar: () => {},
})

export const useSidebar = () => {
  return React.useContext(SidebarContext)
}

export const SidebarProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [open, setOpen] = React.useState(true)

  const toggleSidebar = React.useCallback(() => {
    setOpen((prev) => !prev)
  }, [])

  const value = React.useMemo(
    () => ({
      open,
      setOpen,
      sidebarVariant: {},
      collapsible: false,
      toggleSidebar,
    }),
    [open, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

/* ------------------------------- Components ------------------------------- */
const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      children,
      className,
      variant,
      size,
      open = true,
      setOpen,
      collapsible = false,
      ...props
    },
    ref
  ) => {
    const localRef = React.useRef<HTMLDivElement>(null)
    const resolvedRef = ref || localRef

    const [isOpen, setIsOpen] = React.useState(open)

    React.useEffect(() => {
      setIsOpen(open)
    }, [open])

    React.useEffect(() => {
      setOpen?.(isOpen)
    }, [isOpen, setOpen])

    const toggleSidebar = React.useCallback(() => {
      setIsOpen((prev) => !prev)
    }, [])

    const contextValue = React.useMemo(
      () => ({
        open: isOpen,
        setOpen: setIsOpen,
        sidebarVariant: { variant, size },
        collapsible,
        toggleSidebar,
      }),
      [isOpen, variant, size, collapsible, toggleSidebar]
    )

    return (
      <SidebarContext.Provider value={contextValue}>
        <div
          ref={resolvedRef}
          className={cn(
            sidebarVariants({ variant, size }),
            isOpen ? "w-full md:w-auto" : "w-[--sidebar-collapsed-width]",
            collapsible === "icon" && "w-auto",
            className
          )}
          data-open={isOpen}
          data-collapsible={collapsible}
          data-variant={variant}
          style={
            {
              "--sidebar-width": size === "sm" ? "12rem" : size === "lg" ? "18rem" : "16rem",
              "--sidebar-collapsed-width": collapsible === "icon" ? "4rem" : "3rem",
            } as React.CSSProperties
          }
          {...props}
        >
          {children}
        </div>
      </SidebarContext.Provider>
    )
  }
)
Sidebar.displayName = "Sidebar"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { open, collapsible } = useSidebar()

  return (
    <div
      ref={ref}
      className={cn(
        "flex-1 overflow-auto py-2",
        !open && collapsible && "items-center justify-center",
        className
      )}
      {...props}
    />
  )
})
SidebarContent.displayName = "SidebarContent"

const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("space-y-1 px-2 py-1", className)}
      {...props}
    />
  )
})
SidebarGroup.displayName = "SidebarGroup"

const SidebarGroupLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { open } = useSidebar()

  if (!open) return null

  return (
    <div
      ref={ref}
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  )
})
SidebarGroupLabel.displayName = "SidebarGroupLabel"

const SidebarGroupContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("space-y-1", className)} {...props} />
  )
})
SidebarGroupContent.displayName = "SidebarGroupContent"

const SidebarMenu = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1", className)}
      {...props}
    />
  )
})
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <div ref={ref} className={cn("relative", className)} {...props} />
})
SidebarMenuItem.displayName = "SidebarMenuItem"

type SidebarMenuButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean
}

const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const { open, collapsible } = useSidebar()

    if (asChild) {
      if (React.isValidElement(children)) {
        const buttonClass = cn(
          "inline-flex w-full items-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:text-accent-foreground hover:bg-accent/50",
          !open && collapsible && "justify-center p-2",
          className
        )

        return React.cloneElement(children as React.ReactElement<any>, {
          ...props,
          className: children.props.className 
            ? cn(buttonClass, children.props.className)
            : buttonClass,
        })
      }
      return children
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex w-full items-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:text-accent-foreground hover:bg-accent/50",
          !open && collapsible && "justify-center p-2",
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("mt-auto border-t p-2", className)}
      {...props}
    />
  )
})
SidebarFooter.displayName = "SidebarFooter"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { open, sidebarVariant } = useSidebar()

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all",
        open && "md:ml-[--sidebar-width]",
        !open && "md:ml-[--sidebar-collapsed-width]",
        sidebarVariant.variant === "float" && "ml-0",
        className
      )}
      style={
        {
          "--sidebar-width": sidebarVariant.size === "sm" ? "12rem" : sidebarVariant.size === "lg" ? "18rem" : "16rem",
          "--sidebar-collapsed-width": "3rem",
        } as React.CSSProperties
      }
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"

export {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
}