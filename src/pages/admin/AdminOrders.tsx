import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { pl } from "date-fns/locale";

interface Order {
  id: string;
  package_name: string;
  status: string;
  total_amount: number;
  final_amount: number;
  discount_amount: number;
  video_count: number;
  created_at: string;
  delivery_date: string | null;
  user_id: string;
  profiles: {
    email: string;
    full_name: string | null;
  } | null;
}

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data: ordersData, error: ordersError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);

      if (ordersError) throw ordersError;

      // Fetch profiles for each order
      const ordersWithProfiles = await Promise.all(
        (ordersData || []).map(async (order) => {
          const { data: profile } = await supabase
            .from("profiles")
            .select("email, full_name")
            .eq("id", order.user_id)
            .single();

          return {
            ...order,
            profiles: profile || { email: "", full_name: null },
          };
        })
      );

      setOrders(ordersWithProfiles);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      processing: "default",
      completed: "default",
      cancelled: "destructive",
    };

    const labels: Record<string, string> = {
      pending: "Oczekuje",
      processing: "W trakcie",
      completed: "Zakończone",
      cancelled: "Anulowane",
    };

    return (
      <Badge variant={variants[status] || "default"}>
        {labels[status] || status}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Zamówienia</h1>
        <p className="text-muted-foreground mt-1">
          Ostatnie 100 zamówień w systemie
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista zamówień ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">ID</TableHead>
                <TableHead>Klient</TableHead>
                <TableHead>Pakiet</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Kwota</TableHead>
                <TableHead className="text-right">Zniżka</TableHead>
                <TableHead className="text-right">Razem</TableHead>
                <TableHead>Wideo</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs">
                    {order.id.slice(0, 8)}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="font-medium">
                        {order.profiles?.full_name || "Brak nazwy"}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {order.profiles?.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {order.package_name}
                  </TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-right">
                    {order.total_amount.toFixed(2)} zł
                  </TableCell>
                  <TableCell className="text-right text-destructive">
                    -{order.discount_amount.toFixed(2)} zł
                  </TableCell>
                  <TableCell className="text-right font-bold">
                    {order.final_amount.toFixed(2)} zł
                  </TableCell>
                  <TableCell>{order.video_count}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(order.created_at), "dd MMM yyyy", {
                      locale: pl,
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminOrders;
