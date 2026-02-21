<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = rtrim($uri, '/');
if ($uri === '') $uri = '/';

/* ================= ROOT (UI) ================= */
if ($method === 'GET' && $uri === '/') {
    header("Content-Type: text/html");
    readfile('home.html');
    exit;
}

/* ================= GET EMPLOYEES ================= */
if ($method === 'GET' && $uri === '/employees') {
    header("Content-Type: application/json");
    $stmt = $pdo->query("SELECT * FROM employees ORDER BY id DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

/* ================= ADD EMPLOYEE ================= */
if ($method === 'POST' && $uri === '/employees') {
    header("Content-Type: application/json");
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data['name']) || empty($data['email'])) {
        http_response_code(400);
        echo json_encode(["error" => "Name and Email required"]);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO employees (name,email) VALUES (?,?)");
    $stmt->execute([$data['name'], $data['email']]);

    echo json_encode(["message" => "Employee added"]);
    exit;
}

/* ================= GET ATTENDANCE ================= */
if ($method === 'GET' && $uri === '/attendance') {
    header("Content-Type: application/json");

    $date = $_GET['date'] ?? date('Y-m-d');

    $stmt = $pdo->prepare("
        SELECT attendance.id, employees.name, attendance.status, attendance.attendance_date
        FROM attendance
        JOIN employees ON attendance.employee_id = employees.id
        WHERE attendance.attendance_date = ?
        ORDER BY attendance.id DESC
    ");
    $stmt->execute([$date]);

    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

/* ================= MARK ATTENDANCE ================= */
if ($method === 'POST' && $uri === '/attendance') {
    header("Content-Type: application/json");

    $data = json_decode(file_get_contents("php://input"), true);

    $stmt = $pdo->prepare("
        INSERT INTO attendance (employee_id,status,attendance_date)
        VALUES (?,?,?)
    ");
    $stmt->execute([
        $data['employee_id'],
        $data['status'],
        $data['attendance_date']
    ]);

    echo json_encode(["message" => "Attendance marked"]);
    exit;
}

/* ================= DELETE ATTENDANCE ================= */
if ($method === 'DELETE' && preg_match('#^/attendance/(\d+)$#', $uri, $m)) {
    header("Content-Type: application/json");

    $stmt = $pdo->prepare("DELETE FROM attendance WHERE id=?");
    $stmt->execute([$m[1]]);

    echo json_encode(["message" => "Deleted"]);
    exit;
}

/* ================= 404 ================= */
header("Content-Type: application/json");
http_response_code(404);
echo json_encode(["error" => "Route not found"]);
