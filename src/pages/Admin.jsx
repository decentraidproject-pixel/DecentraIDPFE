import { useState, useEffect } from "react";
import axios from "axios";

function Admin() {
  const [mode, setMode] = useState("");
  const [type, setType] = useState("");
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);

  const token = localStorage.getItem("adminToken");

  // Fetch list
  useEffect(() => {
    if (!type || !mode) return;

    const fetchData = async () => {
      try {
        const url =
          mode === "basic"
            ? `https://decentraid-4-4y2v.onrender.com/api/institution/admin/type/${type}`
            : `https://decentraid-4-4y2v.onrender.com/api/institution/admin/fulltype/${type}`;

        const res = await axios.get(url, {
          headers: { Authorization: "Bearer " + token },
        });

        setList(res.data || []);
        setSelected(null);
      } catch (err) {
        console.error(err);
        alert("API error");
      }
    };

    fetchData();
  }, [type, mode]);

  // Load full details
  const loadDetails = async (id) => {
    try {
      const res = await axios.get(
        `https://decentraid-4-4y2v.onrender.com/api/institution/admin/details/${id}`,
        { headers: { Authorization: "Bearer " + token } }
      );

      setSelected(res.data);
    } catch {
      alert("Failed to load details");
    }
  };

  // Approve
  const approve = async () => {
    await axios.post(
      `https://decentraid-4-4y2v.onrender.com/api/institution/admin/approve/${selected._id}`,
      {},
      { headers: { Authorization: "Bearer " + token } }
    );
    alert("Approved");
  };

  // Reject
  const reject = async () => {
    await axios.post(
      `https://decentraid-4-4y2v.onrender.com/api/institution/admin/reject/${selected._id}`,
      {},
      { headers: { Authorization: "Bearer " + token } }
    );
    alert("Rejected");
  };

  // Helper for empty values
  const show = (val) => val || "N/A";

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" , backgroundColor:"white" }}>
      <h1>Admin Panel</h1>

      {/* Buttons */}
      <button onClick={() => setMode("basic")}>Basic</button>
      <button onClick={() => setMode("full")}>Full</button>

      <br /><br />

      {/* Type */}
      <select onChange={(e) => setType(e.target.value)}>
        <option value="">Select Type</option>
        <option value="School">School</option>
        <option value="College">College</option>
        <option value="University">University</option>
        <option value="Company">Company</option>
        <option value="NGO">NGO</option>
      </select>

      <h3>Total: {list.length}</h3>

      <div style={{ display: "flex", marginTop: "20px" }}>

        {/* LEFT SIDE */}
        <div style={{ width: "40%", borderRight: "2px solid black" }}>
          {list.map((i) => (
            <div
              key={i._id}
              onClick={() => mode === "full" && loadDetails(i._id)}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
                cursor: "pointer"
              }}
            >
              {mode === "basic" && <p>{i.officialName}</p>}

              {mode === "full" && (
                <>
                  <b>{i.officialName}</b>
                  <p>{i.organizationType}</p>
                  <p>{i.email  || "N/A"}</p>
                </>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div style={{ width: "60%", padding: "10px" }}>
          {selected ? (
            <div>
              <h2>{show(selected.officialName)}</h2>

              <p><b>Type:</b> {show(selected.organizationType)}</p>
              <p><b>Year:</b> {show(selected.yearOfEstablishment)}</p>
              <p><b>Registration:</b> {show(selected.registrationNumber)}</p>
              <p><b>Affiliated:</b> {show(selected.affiliatedBody)}</p>

              <hr />

              <p><b>Email:</b> {show(selected.email)}</p>
              <p><b>Contact:</b> {show(selected.contactNumber)}</p>
              <p><b>Website:</b> {show(selected.website)}</p>
              <p><b>Address:</b> {show(selected.address)}</p>
              <p><b>City:</b> {show(selected.city)}</p>
              <p><b>State:</b> {show(selected.state)}</p>
              <p><b>Country:</b> {show(selected.country)}</p>
              <p><b>Postal Code:</b> {show(selected.postalCode)}</p>

              <hr />

              <p><b>Authorized Person:</b> {show(selected.authorizedPersonName)}</p>
              <p><b>Designation:</b> {show(selected.designation)}</p>
              <p><b>Authorized Email:</b> {show(selected.authorizedEmail)}</p>
              <p><b>Authorized Contact:</b> {show(selected.authorizedContact)}</p>

              <hr />

              <p><b>Services:</b> {show(selected.services)}</p>
              <p><b>Total Staff:</b> {selected.totalStaff ?? "N/A"}</p>
              <p><b>Total Members:</b> {selected.totalMembers ?? "N/A"}</p>
              <p><b>Specialization:</b> {show(selected.specialization)}</p>
              <p><b>Working Hours:</b> {show(selected.workingHours)}</p>

              <hr />

              <p><b>Gov Certificate:</b> {show(selected.govCertificateNumber)}</p>
              <p><b>GST:</b> {show(selected.gstNumber)}</p>
              <p><b>PAN:</b> {show(selected.panNumber)}</p>
              <p><b>Accreditation:</b> {show(selected.accreditation)}</p>

              <hr />

              <p><b>Status:</b> {show(selected.status)}</p>

              <br />

              <button onClick={approve}>Approve</button>
              <button onClick={reject}>Reject</button>
            </div>
          ) : (
            <p>Select an institution</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Admin;