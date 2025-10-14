import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface Order {
  id: string;
  total_amount: number;
  order_status: string;
  payment_status: string;
  special_instructions: string | null;
  created_at: string;
  users: {
    full_name: string;
    phone_number: string | null;
  };
  order_items: {
    quantity: number;
    size: string;
    price_at_order: number;
    menu_items: {
      name: string;
    };
  }[];
}

const WorkerOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkWorker = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/worker/auth");
        return;
      }

      const { data: worker } = await supabase
        .from("canteen_workers")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (!worker) {
        await supabase.auth.signOut();
        navigate("/worker/auth");
        return;
      }

      fetchOrders();
    };
    checkWorker();

    const channel = supabase
      .channel("order-updates-worker")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => {
          fetchOrders();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [navigate]);

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        users (
          full_name,
          phone_number
        ),
        order_items (
          quantity,
          size,
          price_at_order,
          menu_items (
            name
          )
        )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load orders");
    } else {
      setOrders(data || []);
    }
    setLoading(false);
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ order_status: newStatus })
      .eq("id", orderId);

    if (error) {
      toast.error("Failed to update order status");
    } else {
      toast.success("Order status updated");
    }
  };

  const updatePaymentStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ payment_status: newStatus })
      .eq("id", orderId);

    if (error) {
      toast.error("Failed to update payment status");
    } else {
      toast.success("Payment status updated");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500";
      case "preparing":
        return "bg-blue-500";
      case "ready":
        return "bg-green-500";
      case "completed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate("/worker/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Order Management</h1>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground">No orders yet</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {orders.map((order) => (
              <Card key={order.id} className="p-6 animate-fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Order ID: {order.id.slice(0, 8)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(order.created_at), "PPp")}
                      </p>
                      <p className="font-medium mt-2">
                        Customer: {order.users.full_name}
                      </p>
                      {order.users.phone_number && (
                        <p className="text-sm text-muted-foreground">
                          Phone: {order.users.phone_number}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      {order.order_items.map((item, idx) => (
                        <div key={idx} className="text-sm">
                          <span className="font-medium">
                            {item.menu_items.name}
                          </span>
                          <span className="text-muted-foreground">
                            {" "}
                            ({item.size}) x {item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.special_instructions && (
                      <div>
                        <p className="text-sm font-medium">Special Instructions:</p>
                        <p className="text-sm text-muted-foreground">
                          {order.special_instructions}
                        </p>
                      </div>
                    )}

                    <p className="text-xl font-bold text-primary">
                      Total: ₹{order.total_amount.toFixed(2)}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Order Status</label>
                      <Select
                        value={order.order_status}
                        onValueChange={(value) =>
                          updateOrderStatus(order.id, value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="preparing">Preparing</SelectItem>
                          <SelectItem value="ready">Ready</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Payment Status
                      </label>
                      <Select
                        value={order.payment_status}
                        onValueChange={(value) =>
                          updatePaymentStatus(order.id, value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2">
                      <Badge className={getStatusColor(order.order_status)}>
                        {order.order_status}
                      </Badge>
                      <Badge variant="outline">{order.payment_status}</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default WorkerOrders;
